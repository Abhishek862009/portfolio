'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { CHAT_MAX_CHARS, CHAT_MAX_MESSAGES, looksLikePersonalData, PII_REPLY, type ChatMessage } from '@/lib/arvish-infotech-chat';

const STARTERS = ['What do you build?', 'How does it work?', 'How do I contact you?'];
const GREETING = 'Hi! I’m an AI helper for Arvish Infotech. Ask me about the services or how to get in touch.';

// AI helper. Messages stay in this component's memory only: nothing is saved in the browser, and the
// server does not store them either. A visitor must confirm they are 18 or older before chatting.
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [ok, setOk] = useState(false);
  const [log, setLog] = useState<ChatMessage[]>([{ role: 'assistant', content: GREETING }]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [log, busy]);

  async function send(raw: string) {
    const content = raw.trim().slice(0, CHAT_MAX_CHARS);
    if (!content || busy) return;
    const next: ChatMessage[] = [...log, { role: 'user', content }];
    setLog(next);
    setText('');
    if (looksLikePersonalData(content)) {
      setLog([...next, { role: 'assistant', content: PII_REPLY }]);
      return;
    }
    setBusy(true);
    try {
      // The greeting is not part of the conversation the AI needs.
      const history = next.filter((m, i) => !(i === 0 && m.role === 'assistant')).slice(-CHAT_MAX_MESSAGES);
      const res = await fetch('/api/arvish-infotech-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      const reply =
        data.reply ??
        (res.status === 429
          ? 'Too many messages for now. Please try again in a few minutes, or use the enquiry form.'
          : 'The helper is not available right now. Please use the enquiry form or email info@arvish.xyz.');
      setLog([...next, { role: 'assistant', content: reply }]);
    } catch {
      setLog([...next, { role: 'assistant', content: 'Could not reach the helper. Please use the enquiry form.' }]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(text);
  }

  return (
    <>
      <button type="button" className="btn fab ask" aria-expanded={open} aria-controls="bv-chat" onClick={() => setOpen((v) => !v)}>
        {open ? 'Close helper' : 'Ask AI'}
      </button>
      <div className="chat" id="bv-chat" role="region" aria-label="Arvish Infotech AI helper" hidden={!open}>
        <header>
          <span>Arvish Infotech AI helper</span>
          <button type="button" className="menu-btn" onClick={() => setOpen(false)}>
            Close
          </button>
        </header>
        {!ok ? (
          <div className="gate">
            <small>
              This helper is an AI. Please don’t type personal details such as your phone number or email here; use the{' '}
              <Link href="/contact" className="textlink">
                enquiry form
              </Link>{' '}
              for that. Messages are sent to Google’s Gemini service to get a reply. See the{' '}
              <Link href="/privacy" className="textlink">
                privacy notice
              </Link>
              .
            </small>
            <button type="button" className="btn gold" onClick={() => setOk(true)}>
              I am 18 or older, continue
            </button>
          </div>
        ) : (
          <>
            <div className="log" aria-live="polite">
              {log.map((m, i) => (
                <div key={i} className={`msg ${m.role === 'user' ? 'me' : 'bot'}`}>
                  {m.content}
                </div>
              ))}
              {busy && <div className="msg bot">Thinking…</div>}
              <div ref={end} />
            </div>
            {log.length === 1 && (
              <div className="gate">
                <div className="chips">
                  {STARTERS.map((s) => (
                    <button key={s} type="button" className="btn" onClick={() => void send(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <form onSubmit={onSubmit}>
              <input
                type="text"
                value={text}
                maxLength={CHAT_MAX_CHARS}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your question"
                aria-label="Your question"
                autoComplete="off"
              />
              <button className="btn gold" disabled={busy || !text.trim()}>
                Send
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}
