'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Seal from './Seal';
import { site } from '../lib/site';

/* ==========================================================================
   Portrait in an offset brass rule frame — not a plain rounded rectangle.
   A hairline brass rectangle sits 14px down and right behind the image, so
   the overhang reads as a printed document border.

   next/image handles the format negotiation (AVIF/WebP) and the responsive
   srcset. That matters here more than usual: the audience is on a phone,
   often on mobile data, and this is the page's LCP element. `sizes` is
   declared because the frame is a grid column, not viewport width.

   If /assets/celebrant.jpg is missing, the frame keeps its shape and a
   dignified monogram panel takes the image's place. It is never a broken
   image icon and never a gap in the layout.
   ========================================================================== */

type PortraitProps = {
  alt: string;
  /** Stamp the animated seal on the corner. Hero only — one per page. */
  withSeal?: boolean;
  caption?: string;
  priority?: boolean;
};

export default function Portrait({
  alt,
  withSeal = false,
  caption,
  priority = false,
}: PortraitProps) {
  const [failed, setFailed] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  /* The markup is server-rendered, so a missing file usually errors before
     React hydrates and the onError below never fires. Catch that case on
     mount: a finished image with zero natural width did not load. */
  useEffect(() => {
    const img = wrapRef.current?.querySelector('img');
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <figure className="portrait">
      <div className="portrait__frame" ref={wrapRef}>
        {failed ? (
          <div
            className="portrait__fallback"
            role="img"
            aria-label={`${alt}. Photograph to be added.`}
          >
            {/* The double rule, not the seal. The seal appears exactly twice
                on the page by design; repeating it here would dilute it. */}
            <div className="rule rule--short" />
            <span className="portrait__fallback-name">{site.celebrant}</span>
            <span className="portrait__fallback-note">{site.role}</span>
          </div>
        ) : (
          <div className="portrait__media">
            <Image
              className="portrait__img"
              src={site.portrait}
              alt={alt}
              width={1077}
              height={1102}
              sizes="(min-width: 900px) 42vw, (min-width: 600px) 26rem, 100vw"
              priority={priority}
              quality={82}
              onError={() => setFailed(true)}
            />
          </div>
        )}

        {withSeal && <Seal animate className="portrait__seal" />}
      </div>

      {caption && <figcaption className="portrait__caption">{caption}</figcaption>}
    </figure>
  );
}
