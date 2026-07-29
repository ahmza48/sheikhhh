import type { Metadata } from 'next';
import Link from 'next/link';
import FaqGroups from '../components/FaqGroups';
import PageHero from '../components/PageHero';
import { faqGroups } from '../lib/content';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Questions',
  description:
    'Answers on NOIM timing, documents, witnesses, the mahr, the wali, venues, languages and fees for nikah and legal marriage in Sydney.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  const total = faqGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Questions"
        title="What families ask most"
        lede={`${total} questions, grouped. If yours is not here, call ${site.phoneDisplay} — the first conversation costs nothing.`}
      />

      <section className="section section--flush-top" aria-label="Frequently asked questions">
        <div className="wrap">
          <FaqGroups />

          <div className="faq__foot" data-reveal>
            <p>Still not sure what applies to your situation?</p>
            <Link className="btn" href="/contact">
              Ask us directly
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
