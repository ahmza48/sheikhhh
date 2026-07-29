/* ==========================================================================
   The signature element.

   Built from the paperwork: a thick brass ring and a hairline ring — the same
   double rule used as the section divider, closed into a circle — around two
   interlocking circles, with brass ticks in the ring gap and on the cardinals.

   `animate` draws the stroke on page load (stagger comes from CSS nth-child).
   The reduced-scale static version reappears beside the "Authorised marriage
   celebrant" trust claim, with heavier strokes so it holds up at 30px.
   ========================================================================== */

type SealProps = {
  /** Draw the stroke on mount. Use once per page. */
  animate?: boolean;
  className?: string;
  size?: number;
};

export default function Seal({ animate = false, className, size }: SealProps) {
  const drawn = animate ? { 'data-draw': '' } : {};
  const faded = animate ? { 'data-fade': '' } : {};

  // Static instances render small, so their strokes need more weight.
  const w = animate
    ? { ring: 2, hair: 0.9, pair: 1.3 }
    : { ring: 3, hair: 1.6, pair: 2.4 };

  return (
    <svg
      className={['seal', className].filter(Boolean).join(' ')}
      viewBox="0 0 100 100"
      fill="none"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <circle {...drawn} cx="50" cy="50" r="44" pathLength={1} stroke="#B08D57" strokeWidth={w.ring} strokeLinecap="round" />
      <circle {...drawn} cx="50" cy="50" r="38.5" pathLength={1} stroke="#B08D57" strokeWidth={w.hair} strokeLinecap="round" opacity="0.85" />
      <circle {...drawn} cx="43" cy="50" r="13" pathLength={1} stroke="#B08D57" strokeWidth={w.pair} strokeLinecap="round" />
      <circle {...drawn} cx="57" cy="50" r="13" pathLength={1} stroke="#B08D57" strokeWidth={w.pair} strokeLinecap="round" />

      <g fill="#B08D57" {...faded}>
        <path d="M50 38.2 52 41.2 50 44.2 48 41.2Z" />
        <path d="M50 55.8 52 58.8 50 61.8 48 58.8Z" />
        <path d="M50 3.2 51.9 6.2 50 9.2 48.1 6.2Z" />
        <path d="M50 90.8 51.9 93.8 50 96.8 48.1 93.8Z" />
        <path d="M3.2 50 6.2 48.1 9.2 50 6.2 51.9Z" />
        <path d="M90.8 50 93.8 48.1 96.8 50 93.8 51.9Z" />
      </g>
    </svg>
  );
}
