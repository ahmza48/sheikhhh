import Image from 'next/image';
import Link from 'next/link';
import HtmlComment from '../HtmlComment';
import Seal from '../Seal';
import { PhoneIcon, WhatsAppIcon } from '../Icons';
import { images } from '../../lib/images';
import { site, trustPoints } from '../../lib/site';

/* Full-viewport hero: photograph, deep overlay at 0.6, everything centred.
   Headline and subhead rise and fade on load with a 60ms stagger. */

export default function HomeHero() {
  return (
    <section className="hero hero--full" aria-labelledby="hero-title">
      <HtmlComment text="[PLACEHOLDER] Hero backdrop is a random stock photograph from picsum.photos, not a real ceremony. Replace via app/lib/images.ts before launch." />

      <div className="hero__bg" aria-hidden="true">
        <Image
          src={images.heroBackdrop}
          alt=""
          fill
          priority
          quality={78}
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: '50% 45%' }}
        />
        <span className="hero__scrim" />
      </div>

      <div className="wrap hero__content">
        <div className="rise" style={{ '--i': 0 } as React.CSSProperties}>
          <Seal animate className="hero__seal" />
        </div>

        <p className="hero__eyebrow rise" style={{ '--i': 1 } as React.CSSProperties}>
          Nikah &amp; legal marriage &middot; {site.suburb}, Sydney
        </p>

        <h1 className="hero__title rise" id="hero-title" style={{ '--i': 2 } as React.CSSProperties}>
          Your Nikah and your legal marriage, done together.
        </h1>

        <p className="hero__lead rise" style={{ '--i': 3 } as React.CSSProperties}>
          I am a qazi and an authorised marriage celebrant in {site.suburb}. I perform
          the Nikah the way it should be performed, and I register your marriage under
          Australian law on the same day. One person. One booking. No second
          appointment at the registry.
        </p>

        <div className="hero__actions rise" style={{ '--i': 4 } as React.CSSProperties}>
          <a className="btn btn--brass" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp us
          </a>
          <a className="btn btn--outline-light" href={site.phoneHref}>
            <PhoneIcon />
            Call {site.phoneDisplay}
          </a>
          <Link className="btn btn--ghost-light" href="/contact">
            Enquire online
          </Link>
        </div>

        <ul className="trust trust--light rise" style={{ '--i': 5 } as React.CSSProperties}>
          {trustPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
