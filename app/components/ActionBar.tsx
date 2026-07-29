'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '../lib/site';
import { PhoneIcon, WhatsAppIcon } from './Icons';

/* Call / WhatsApp, below 768px only, sliding up once the hero has scrolled
   out of view. Pages without a hero fall back to a fixed scroll threshold,
   otherwise the bar would never appear on six of the seven pages. */

const FALLBACK_THRESHOLD = 420;

export default function ActionBar() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setShown(false);
    const hero = document.querySelector('.hero');

    if (hero && typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        ([entry]) => setShown(!entry.isIntersecting),
        { threshold: 0 }
      );
      io.observe(hero);
      return () => io.disconnect();
    }

    const onScroll = () => setShown(window.scrollY > FALLBACK_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <div className={`actionbar${shown ? ' is-shown' : ''}`}>
      <a href={site.phoneHref}>
        <PhoneIcon size={16} />
        Call
      </a>
      <a
        className="is-alt"
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon size={16} />
        WhatsApp
      </a>
    </div>
  );
}
