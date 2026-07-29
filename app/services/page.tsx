import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HtmlComment from '../components/HtmlComment';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import { pricingTiers, serviceDetails } from '../lib/content';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Nikah ceremony, legal civil marriage, both together on the same day, NOIM lodgement and document help, small nikah at short notice, and ceremonies at your home, venue or masjid across Sydney.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Services"
        lede="Six ways of doing the same job properly: making the contract sound, and making the marriage legal. Every one of them includes the paperwork."
      />

      <HtmlComment text="[PLACEHOLDER] Every service image is a random stock photograph from picsum.photos. Replace via app/lib/images.ts before launch." />

      {serviceDetails.map((service, i) => (
        <section
          key={service.slug}
          id={service.slug}
          className={`svc${i % 2 === 1 ? ' svc--flip' : ''}${
            i % 2 === 1 ? ' svc--sage' : ''
          }`}
          aria-labelledby={`${service.slug}-title`}
        >
          <div className="wrap">
            <div className="svc__grid">
              <div className="svc__media" data-reveal>
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={1200}
                  height={900}
                  quality={78}
                  sizes="(min-width: 900px) 50vw, 100vw"
                />
              </div>

              <div className="svc__body" data-reveal>
                <div className="rule" aria-hidden="true" />
                <p className="eyebrow">Service {service.no}</p>
                <h2 id={`${service.slug}-title`}>{service.title}</h2>
                <p className="svc__lede">{service.lede}</p>

                {service.body.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}

                <h3 className="svc__includes-h">What is included</h3>
                <ul className="svc__includes">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <span className="creds__dot" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* --- Pricing ------------------------------------------------------ */}
      <section className="section" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Fees"
            title="Clear pricing, nothing hidden"
            titleId="pricing-title"
            intro="One price, agreed before you book. Travel cost, if any, is confirmed up front rather than added later. The first conversation costs nothing."
          />

          <HtmlComment text="[CONFIRM WITH CLIENT] Every amount below is a placeholder. Do not publish real-looking prices that have not been confirmed by the celebrant. See app/lib/content.ts." />

          <ul className="tiers" data-stagger>
            {pricingTiers.map((tier) => (
              <li
                className={`tier${tier.featured ? ' tier--featured' : ''}`}
                key={tier.name}
                data-reveal
              >
                {tier.featured && <span className="tier__flag">Most booked</span>}

                <h3 className="tier__name">{tier.name}</h3>
                <p className="tier__price">
                  <span className="tier__amount">{tier.price}</span>
                  <span className="tier__cadence">{tier.cadence}</span>
                </p>
                <p className="tier__summary">{tier.summary}</p>

                <ul className="tier__features">
                  {tier.features.map((f) => (
                    <li key={f}>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M3 8.5l3.5 3.5L13 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link className={`btn ${tier.featured ? '' : 'btn--ghost'} btn--block`} href="/contact">
                  Enquire about this
                </Link>
              </li>
            ))}
          </ul>

          <p className="tiers__note" data-reveal>
            Not sure which one you need? Call {site.phoneDisplay} and describe
            your situation. I will tell you which applies and what it costs,
            before you commit to anything.
          </p>
        </div>
      </section>
    </>
  );
}
