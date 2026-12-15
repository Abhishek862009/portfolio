'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type MouseEvent } from 'react';

import { ArvishInfotechMark } from './ArvishInfotechLogo';

// Five choices only (Hick's law). Process is reached from Services and Home.
const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function ArvishInfotechHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (dialog.current?.open) dialog.current.close();
  }, [pathname]);

  // A click on the dark backdrop lands on the <dialog> itself, outside the drawer's own box.
  function onBackdrop(e: MouseEvent<HTMLDialogElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) e.currentTarget.close();
  }

  return (
    <header className="top w">
      <Link href="/" className="logo">
        <ArvishInfotechMark />
        Arvish Infotech
      </Link>
      <button type="button" className="menu-btn" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Menu
      </button>
      <dialog ref={dialog} className="drawer" aria-label="Arvish Infotech menu" onClick={onBackdrop}>
        <form method="dialog">
          <button className="menu-btn">Close</button>
        </form>
        <nav aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => dialog.current?.close()}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
