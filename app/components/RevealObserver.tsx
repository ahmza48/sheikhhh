'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/* Scroll reveals. Elements start at opacity 0 / translateY(24px) and animate
   in over 500ms ease-out, fired once each. Children of a [data-stagger] group
   are delayed 80ms apart.

   Re-runs on every route change: the layout does not remount during a
   client-side navigation, so a mount-only effect would leave every element on
   the second page invisible forever. */

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Assign stagger delays before observing, so a group that is already in
       view on load still cascades. */
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
      Array.from(group.children).forEach((child, i) => {
        (child as HTMLElement).style.setProperty('--rd', `${i * 80}ms`);
      });
    });

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (els.length === 0) return;

    if (reduce || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
