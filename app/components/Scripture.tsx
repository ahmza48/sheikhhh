import HtmlComment from './HtmlComment';

/* ==========================================================================
   Scripture band. Framed in the celebrant's first-person voice so it reads as
   his conviction rather than as audience targeting.

   Handling rules, all non-negotiable:
   - Real text, never an image. lang="ar" dir="rtl", Amiri Quran, line-height
     2.2 so the tashkeel has room.
   - Never letter-spaced and never text-transformed: both break Arabic letter
     joining.
   - Never over a photograph. Never animated beyond a plain fade. Never in a
     carousel and never horizontally scrolled.
   - The Arabic fallback stack in globals.css is limited to faces that render
     full vocalisation, so blocking the webfont degrades correctly.
   ========================================================================== */

export default function Scripture({ voice }: { voice?: string }) {
  return (
    <aside className="scripture" aria-label="A verse from the celebrant">
      <div className="wrap">
        <div className="scripture__inner" data-reveal>
          <p className="scripture__voice">
            &ldquo;{voice ?? 'This is the verse I recite at every nikah I perform.'}&rdquo;
          </p>
          <div className="rule rule--short" aria-hidden="true" />

          <HtmlComment text="[VERIFY WITH CLIENT] Arabic text of the verse below. The client is the scholar; the exact wording is his call." />
          <p className="ayah" lang="ar" dir="rtl">
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا
            إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </p>

          <HtmlComment text="[VERIFY WITH CLIENT] English rendering below. This is an original plain-language rendering written for this site, not a copy of any published translation, so no licence is required. If the client prefers a specific published translation, check its licence before using it." />
          <p className="ayah__en">
            And among His signs is that He created for you spouses from among
            yourselves, so that you may find tranquillity in them, and He placed
            between you love and mercy.
          </p>
          <span className="ayah__ref">Surah Ar-Rum 30:21</span>
        </div>
      </div>
    </aside>
  );
}
