'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { galleryFilters, galleryPhotos } from '../lib/images';

/* ==========================================================================
   Masonry gallery with category filters and a lightbox.

   Layout is CSS multi-column (3 / 2 / 1), which gives a true masonry flow
   without JavaScript measuring anything.

   Filtering animates items to opacity 0 / scale(0.95) before removing them
   from layout, so the grid does not snap. Items are marked `hidden` after the
   transition rather than only visually faded, otherwise filtered-out
   photographs would stay in the tab order and be read by screen readers.
   ========================================================================== */

const EXIT_MS = 260;

export default function GalleryGrid() {
  const [filter, setFilter] = useState<string>('all');
  const [settled, setSettled] = useState<string>('all');
  const [open, setOpen] = useState<number | null>(null);

  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  /* Two-phase filter: paint the exit, then commit the layout change. */
  useEffect(() => {
    if (filter === settled) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setSettled(filter);
      return;
    }
    const t = window.setTimeout(() => setSettled(filter), EXIT_MS);
    return () => window.clearTimeout(t);
  }, [filter, settled]);

  const visible = useMemo(
    () =>
      galleryPhotos.filter(
        (p) => settled === 'all' || p.category === settled
      ),
    [settled]
  );

  /* The lightbox steps through the filtered set, not the full set, so the
     arrows never jump to a photograph that is not on screen. */
  const active = open === null ? null : visible[open];

  const go = useCallback(
    (delta: number) => {
      setOpen((cur) => {
        if (cur === null) return cur;
        const next = cur + delta;
        if (next < 0) return visible.length - 1;
        if (next >= visible.length) return 0;
        return next;
      });
    },
    [visible.length]
  );

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => closeRef.current?.focus());
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      } else if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const items = Array.from(
          document.querySelectorAll<HTMLElement>('.lightbox button')
        );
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
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, go]);

  return (
    <>
      <div className="filters" data-reveal role="group" aria-label="Filter photographs by ceremony type">
        {galleryFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter${filter === f.id ? ' is-active' : ''}`}
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setOpen(null);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="filters__count" data-reveal role="status" aria-live="polite">
        Showing {visible.length} of {galleryPhotos.length} photographs
      </p>

      <div className={`masonry${filter !== settled ? ' is-changing' : ''}`}>
        {visible.map((photo, i) => (
          <figure className="shot" key={photo.src} data-category={photo.category}>
            <button
              type="button"
              className="shot__btn"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Enlarge photograph: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={900}
                height={1100}
                quality={76}
                sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw"
              />
              <span className="shot__overlay">
                <span className="shot__caption">{photo.caption}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M16 16l4.5 4.5M11 8v6M8 11h6" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </figure>
        ))}
      </div>

      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            onClick={close}
            aria-label="Close photograph"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => go(-1)}
            aria-label="Previous photograph"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <figure className="lightbox__figure">
            <Image
              key={active.src}
              src={active.src}
              alt={active.alt}
              width={1400}
              height={1100}
              quality={82}
              sizes="90vw"
            />
            <figcaption>
              {active.caption}
              <span className="lightbox__count">
                {(open ?? 0) + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => go(1)}
            aria-label="Next photograph"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
