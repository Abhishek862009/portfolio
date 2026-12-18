import { NextResponse } from 'next/server';

import {
  CHAT_MAX_CHARS,
  CHAT_MAX_MESSAGES,
  PII_REPLY,
  SYSTEM_PROMPT,
  looksLikePersonalData,
  type ChatMessage,
} from '@/lib/arvish-infotech-chat';

// The Gemini key lives only here, on the server (environment variable GEMINI_API_KEY). It is never sent to
// the browser. Model names change often, so the model is also an environment variable (GEMINI_MODEL).
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const ALLOWED_ORIGINS = new Set(['https://www.arvish.xyz', 'https://arvish.xyz']);

// Best-effort abuse limits. In serverless hosting each instance keeps its own counters, so these slow
// abuse down but are not a hard guarantee; the real ceiling is the free-tier quota itself.
const PER_IP_LIMIT = 8; // messages per 10 minutes
const DAILY_LIMIT = 300; // messages per instance per day
const hits = new Map<string, number[]>();
let day = { key: '', count: 0 };

function allowed(ip: string): boolean {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (day.key !== today) day = { key: today, count: 0 };
  if (day.count >= DAILY_LIMIT) return false;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= PER_IP_LIMIT) return false;
  recent.push(now);
  hits.set(ip, recent);
  day.count += 1;
  if (hits.size > 5000) hits.clear();
  return true;
}

function parse(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== 'object') return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > CHAT_MAX_MESSAGES) return null;
  const out: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== 'object') return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null;
    const text = content.trim().slice(0, CHAT_MAX_CHARS);
    if (!text) return null;
    out.push({ role, content: text });
  }
  return out[out.length - 1].role === 'user' ? out : null;
}

export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  const dev = process.env.NODE_ENV !== 'production';
  if (origin && !ALLOWED_ORIGINS.has(origin) && !(dev && origin.startsWith('http://localhost'))) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'unavailable' }, { status: 503 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }
  const messages = parse(body);
  if (!messages) return NextResponse.json({ error: 'bad_request' }, { status: 400 });

  // Personal details never leave this server for the AI service.
  if (messages.some((m) => m.role === 'user' && looksLikePersonalData(m.content))) {
    return NextResponse.json({ reply: PII_REPLY });
  }

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (!allowed(ip)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: messages.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
          generationConfig: { maxOutputTokens: 400, temperature: 0.4 },
        }),
        signal: ctrl.signal,
      }
    );
    if (!res.ok) return NextResponse.json({ error: 'upstream' }, { status: 502 });
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim();
    if (!reply) return NextResponse.json({ error: 'upstream' }, { status: 502 });
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  } finally {
    clearTimeout(timer);
  }
}

export function GET() {
  return NextResponse.json({ error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });
}
