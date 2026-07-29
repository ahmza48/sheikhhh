'use client';

import { useEffect, useRef } from 'react';
import { steps } from '../lib/site';
import SectionHead from './SectionHead';

/* Four real steps, in order, so the numbering is earned.
   Desktop: horizontal timeline with a brass line that fills with scroll
   position through the section. Mobile: the same line, vertical. */

export default function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(list.querySelectorAll<HTMLElement>('.step'));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      list.style.setProperty('--p', '1');
      items.forEach((item) => item.classList.add('is-active'));
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      // 0 when the block's top reaches 85% of the viewport height,
      // 1 when its bottom passes 35%. Clamped at both ends.
      const start = vh * 0.85;
      const end = vh * 0.35;
      const span = rect.height + (start - end) || 1;
      const p = Math.min(1, Math.max(0, (start - rect.top) / span));

      list.style.setProperty('--p', String(p));
      items.forEach((item, i) => {
        item.classList.toggle('is-active', p >= i / items.length + 0.05);
      });
    };

    const request = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  return (
    <section className="section" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <SectionHead
          eyebrow="The process"
          title="How it works"
          titleId="how-title"
          intro="Four steps, in order. Nothing else is asked of you."
        />

        <ol className="steps" ref={listRef}>
          {steps.map((step, i) => (
            <li
              className="step"
              key={step.label}
              data-reveal
              style={{ '--rd': `${i * 70}ms` } as React.CSSProperties}
            >
              <span className="step__mark" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="step__no">{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
