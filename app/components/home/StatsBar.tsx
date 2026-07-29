'use client';

import { useEffect, useRef } from 'react';
import { stats } from '../../lib/content';
import HtmlComment from '../HtmlComment';

/* Numbers count up from 0 when the bar scrolls into view, once only.

   Under prefers-reduced-motion the final value is written immediately. The
   final value is also what renders server-side, so the figure is correct with
   scripting disabled and never shows a stuck "0". */

const DURATION = 1400;

export default function StatsBar() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const nums = Array.from(root.querySelectorAll<HTMLElement>('[data-count]'));
    if (nums.length === 0) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return; // Server-rendered value already correct.
    }

    // Only blank them once we know we can animate.
    nums.forEach((el) => {
      el.textContent = `0${el.dataset.suffix ?? ''}`;
    });

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        nums.forEach((el) => {
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? '';
          el.textContent = `${Math.round(target * eased)}${suffix}`;
        });
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.35 }
    );
    io.observe(root);

    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="stats" aria-label="At a glance" ref={ref}>
      <HtmlComment text="[CONFIRM WITH CLIENT] The 500+ ceremonies and 10+ years figures are unverified. They are factual claims about a real business — publishing them unconfirmed is misleading conduct under the Australian Consumer Law. See app/lib/content.ts." />

      <div className="wrap">
        <ul className="stats__grid" data-stagger>
          {stats.map((stat) => (
            <li className="stats__item" key={stat.label} data-reveal>
              <span className="stats__value">
                {stat.countTo === null ? (
                  stat.value
                ) : (
                  <span data-count={stat.countTo} data-suffix={stat.suffix}>
                    {stat.value}
                  </span>
                )}
              </span>
              <span className="stats__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
