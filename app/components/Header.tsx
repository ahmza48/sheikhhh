'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { nav, site } from '../lib/site';
import { PhoneIcon, WhatsAppIcon } from './Icons';

/* Transparent over the hero, solid --paper with a hairline bottom border once
   the page scrolls past 80px. Below 900px the nav collapses to a full-screen
   --deep overlay: focus-trapped, Escape-closable, body scroll locked.

   The active link is derived from the route with usePathname rather than
   window.location, so it stays correct across client-side navigation. */

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close the overlay whenever the route changes. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Body scroll lock while the overlay is open. */
  useEffect(() => {
    if (!open) return;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const { overflow, paddingRight } = document.body.style;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    burgerRef.current?.focus();
  }, []);

  /* Escape and focus trap. */
  useEffect(() => {
    if (!open) return;
    const panel = menuRef.current;
    if (!panel) return;

    const focusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null);

    /* A single rAF is too early — those callbacks run before style recalc, so
       the panel still computes as hidden and .focus() fails silently. */
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => focusables()[0]?.focus());
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  return (
    <>
      <header className={`header${stuck ? ' is-stuck' : ''}`}>
        <div className="header__inner">
          <Link className="wordmark" href="/" aria-label={`${site.name}, home`}>
            <span className="wordmark__name">{site.name}</span>
            <span className="wordmark__sub">
              {site.suburb} &middot; Sydney &middot; NSW
            </span>
          </Link>

          <nav className="nav" aria-label="Main">
            <ul className="nav__list">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    className={`nav__link${isActive(item.href) ? ' active' : ''}`}
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__cta">
            <a className="btn btn--sm" href={site.phoneHref}>
              Call now
            </a>
            <button
              ref={burgerRef}
              className="burger"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => (open ? close() : setOpen(true))}
            >
              <span className="burger__box" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={`menu${open ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <button
          type="button"
          className="menu__close"
          onClick={close}
          aria-label="Close menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <nav aria-label="Mobile">
          <ul className="menu__list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  className={`menu__link${isActive(item.href) ? ' active' : ''}`}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu__actions">
          <a className="btn btn--brass" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Message on WhatsApp
          </a>
          <a className="btn btn--outline-light" href={site.phoneHref}>
            <PhoneIcon />
            Call {site.phoneDisplay}
          </a>
          <p className="menu__meta">
            Based in {site.suburb}. We travel across Sydney and NSW.
          </p>
        </div>
      </div>
    </>
  );
}
