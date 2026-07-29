/* Compact hero used by the six inner pages, so they share one rhythm with the
   home page without repeating its full-viewport treatment. */

export default function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="pagehero" aria-labelledby="pagehero-title">
      <div className="wrap">
        <div className="pagehero__inner">
          <div className="rise" style={{ '--i': 0 } as React.CSSProperties}>
            <div className="rule" aria-hidden="true" />
            <p className="eyebrow">{eyebrow}</p>
          </div>
          <h1 id="pagehero-title" className="rise" style={{ '--i': 1 } as React.CSSProperties}>
            {title}
          </h1>
          {lede && (
            <p className="pagehero__lede rise" style={{ '--i': 2 } as React.CSSProperties}>
              {lede}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
