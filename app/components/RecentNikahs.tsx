import { recentNikahs } from '../lib/site';
import HtmlComment from './HtmlComment';
import SectionHead from './SectionHead';

/* ==========================================================================
   Recent nikahs.

   For this business, evidence of steady recent work does more for trust than
   any testimonial — it answers "is this person actually active, and do they
   serve my suburb?" without asking a couple to go on the record.

   No names. Month, ceremony type, suburb and one plain sentence.
   ========================================================================== */

export default function RecentNikahs() {
  return (
    <section className="section section--sage" id="recent" aria-labelledby="recent-title">
      <div className="wrap">
        <SectionHead
          eyebrow="Recently"
          title="Nikahs performed lately"
          titleId="recent-title"
          intro="A short record of recent ceremonies, so you can see the kind of work we do and where we travel. No names are published."
        />

        <HtmlComment text="[PLACEHOLDER] Every entry below is invented for layout purposes. Replace with real ceremonies, or delete this section entirely, before launch. Never publish a couple's details without their permission — first names only, or no names at all." />

        <ol className="record">
          {recentNikahs.map((item, i) => (
            <li
              className="record__row"
              key={`${item.month}-${item.where}-${item.type}`}
              data-reveal
              style={{ '--rd': `${i * 70}ms` } as React.CSSProperties}
            >
              <div className="record__date">
                <span className="record__month">{item.month}</span>
                <span className="record__year">{item.year}</span>
              </div>

              <div className="record__body">
                <h3 className="record__type">{item.type}</h3>
                <p className="record__note">{item.note}</p>
              </div>

              <div className="record__where">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                {item.where}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
