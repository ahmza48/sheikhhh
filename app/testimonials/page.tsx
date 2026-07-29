import type { Metadata } from 'next';
import Link from 'next/link';
import HtmlComment from '../components/HtmlComment';
import PageHero from '../components/PageHero';
import { testimonialsFull } from '../lib/content';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Testimonials',
  description:
    'What families across Sydney say about having their nikah and legal marriage handled together by one qazi.',
  alternates: { canonical: '/testimonials' },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="In their words"
        title="Families we have married"
        lede="No star ratings and no stock photographs of couples. Just what people said afterwards."
      />

      <section className="section section--flush-top" aria-label="Testimonials">
        <div className="wrap">
          <HtmlComment text="[PLACEHOLDER] Not one of the twelve testimonials below is real. Every one was written for layout purposes. Replace with genuine comments from real couples, with their written permission, or delete this page. Publishing invented testimonials is a breach of the Australian Consumer Law." />

          <ul className="quote-cards quote-cards--three" data-stagger>
            {testimonialsFull.map((item) => (
              <li className="quote-card" key={item.quote} data-reveal>
                <blockquote>{item.quote}</blockquote>
                <div className="quote-card__meta">
                  <span className="quote-card__who">{item.who}</span>
                  <span className="quote-card__type">
                    {item.ceremony} &middot; {item.where}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reviewcta on-dark" aria-labelledby="reviewcta-title">
        <div className="wrap">
          <div className="reviewcta__inner" data-reveal>
            <div>
              <p className="eyebrow eyebrow--light">Leave a review</p>
              <h2 id="reviewcta-title">Were you married by us?</h2>
              <p className="reviewcta__lede">
                A short review helps the next family decide, and it takes two
                minutes. If something went wrong, tell me directly first — call{' '}
                {site.phoneDisplay} and I will put it right.
              </p>
            </div>

            <div className="reviewcta__actions">
              {/* [CONFIRM WITH CLIENT] Replace with the real Google Business review link. */}
              <a
                className="btn btn--brass"
                href="https://search.google.com/local/writereview?placeid=CONFIRM-WITH-CLIENT"
                target="_blank"
                rel="noopener noreferrer"
              >
                Write a Google review
              </a>
              <Link className="btn btn--outline-light" href="/contact">
                Contact us instead
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
