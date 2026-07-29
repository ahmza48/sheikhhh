import Link from 'next/link';
import HtmlComment from '../HtmlComment';
import SectionHead from '../SectionHead';
import { testimonialsFull } from '../../lib/content';

/* Three cards, brass left border, no star ratings and no avatars. */

export default function TestimonialsPreview() {
  const three = testimonialsFull.slice(0, 3);

  return (
    <section className="section" aria-labelledby="tpreview-title">
      <div className="wrap">
        <SectionHead
          eyebrow="In their words"
          title="Families we have married"
          titleId="tpreview-title"
        />

        <HtmlComment text="[PLACEHOLDER] Invented copy. Replace with genuine comments from real couples, with written permission, or delete. Publishing invented testimonials breaches the Australian Consumer Law." />

        <ul className="quote-cards" data-stagger>
          {three.map((item) => (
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

        <p className="section__cta" data-reveal>
          <Link className="btn btn--ghost" href="/testimonials">
            Read more from families
          </Link>
        </p>
      </div>
    </section>
  );
}
