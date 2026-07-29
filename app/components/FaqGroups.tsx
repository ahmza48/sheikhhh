'use client';

import { useRef, useState } from 'react';
import { faqGroups } from '../lib/content';
import { ChevronIcon } from './Icons';

/* Disclosure accordion across four groups. grid-template-rows 0fr → 1fr over
   350ms, chevron rotates 180deg, aria-expanded maintained. Collapsed answers
   are hidden from assistive tech via visibility, not just clipped.

   Keys are "groupIndex:itemIndex" so the four groups share one open-at-a-time
   state without their indices colliding. Arrow keys, Home and End move
   between headers within a group. */

export default function FaqGroups() {
  const [open, setOpen] = useState<string | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (e: React.KeyboardEvent, g: number, i: number) => {
    const last = faqGroups[g].items.length - 1;
    let next: number | null = null;

    if (e.key === 'ArrowDown') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowUp') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;

    if (next !== null) {
      e.preventDefault();
      btnRefs.current[`${g}:${next}`]?.focus();
    }
  };

  return (
    <div className="faqgroups">
      {faqGroups.map((group, g) => (
        <section
          className="faqgroup"
          key={group.heading}
          aria-labelledby={`faqgroup-${g}`}
        >
          <div className="faqgroup__head" data-reveal>
            <div className="rule" aria-hidden="true" />
            <p className="eyebrow">Part {g + 1}</p>
            <h2 id={`faqgroup-${g}`}>{group.heading}</h2>
            <p className="sec-intro">{group.intro}</p>
          </div>

          <div className="faq" data-reveal>
            {group.items.map((item, i) => {
              const key = `${g}:${i}`;
              const isOpen = open === key;
              return (
                <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.q}>
                  <h3 className="faq__heading">
                    <button
                      ref={(el) => {
                        btnRefs.current[key] = el;
                      }}
                      className="faq__btn"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${g}-${i}`}
                      id={`faq-btn-${g}-${i}`}
                      onClick={() => setOpen(isOpen ? null : key)}
                      onKeyDown={(e) => onKeyDown(e, g, i)}
                    >
                      <span className="faq__q">{item.q}</span>
                      <ChevronIcon className="faq__chev" />
                    </button>
                  </h3>

                  <div
                    className="faq__panel"
                    id={`faq-panel-${g}-${i}`}
                    aria-labelledby={`faq-btn-${g}-${i}`}
                  >
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
