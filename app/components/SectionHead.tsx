/* Double brass rule with the section label printed beneath it, form-caption
   style. This is the page's structural signature — every section opens with it. */

type SectionHeadProps = {
  eyebrow: string;
  title: string;
  titleId: string;
  intro?: string;
};

export default function SectionHead({ eyebrow, title, titleId, intro }: SectionHeadProps) {
  return (
    <div className="sec-head" data-reveal>
      <div className="rule" aria-hidden="true" />
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </div>
  );
}
