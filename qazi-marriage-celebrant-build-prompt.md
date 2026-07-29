# Build Prompt — Qazi Marriage Celebrant (Sydney)

> Paste everything below into Claude. Fill the three `<<< >>>` placeholders first.

---

You are the design lead and front-end engineer for a small studio. Build a complete, production-ready marketing website for a real client. Do not produce a templated result — make deliberate, defensible design choices for this specific brief.

## 1. The client

**Business name:** Qazi Marriage Celebrant
**Celebrant:** <<< FULL NAME — e.g. "Sheikh M. Hanieh" >>>
**Positioning line:** We cater for all your marriage needs — All Religion Marriage Celebrant, legal civil marriage registered in Australia.
**Based in:** Punchbowl, Sydney, NSW — services all of Sydney and greater NSW
**Phone / WhatsApp:** +61 475 409 700
**Email:** mhm.hanieh@gmail.com
**Portrait photo:** use `/assets/celebrant.jpg` (I will drop the real file in; render it properly and handle a missing-image fallback gracefully)

**Who the visitor is:** an engaged couple, or more often a parent or older sibling, searching on a phone, comparing two or three celebrants, deciding within a day. Many are from Sydney's Lebanese, Pakistani, Indian, Bangladeshi, Fijian and Afghan communities. English may be their second language. The one thing they need to believe within five seconds: *this person will make our marriage both religiously proper and legally valid, without us having to figure out the paperwork.*

**The single differentiator — build the whole site around it:** most celebrants in this market serve one faith only. This client conducts ceremonies across all religions *and* is set up for legally registered Australian civil marriage. One person, any faith, fully legal. The competitor at alwasilmarriagecelebrant.com.au is Muslim-only; our advantage is breadth without losing religious credibility. Lead with it in the hero, and give faith coverage its own section — do not bury it in a bullet list.

## 2. Design direction

Professional, minimal, sleek. Restraint everywhere, boldness in exactly one place.

Do **not** produce any of these — they are AI-design defaults, not choices: cream `#F4F1EA` background with terracotta accent; near-black page with one acid accent; broadsheet layout with hairline rules and zero border-radius. Also avoid the wedding-industry cliché of blush pink, script fonts everywhere, and stock-photo couples in fields.

**Palette** (use these as CSS custom properties; adjust only with a stated reason):

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F7F7F4` | page ground |
| `--ink` | `#14201C` | body text |
| `--deep` | `#1E3A34` | primary — deep eucalyptus, headers, footer, buttons |
| `--brass` | `#B08D57` | accent — seals, rules, small marks. Use sparingly |
| `--muted` | `#6B7C77` | secondary text, captions |
| `--sage` | `#EDF0EC` | tinted panels — scripture band, quiet sections |
| `--line` | `#E2E2DC` | dividers, borders |

Why this palette fits this business: deep green and brass is green-and-gold, which reads as Australian national colour without waving a flag, and green carries positive weight in Islamic visual culture while staying auspicious-to-neutral in Hindu, Sikh and Christian contexts. It is the one hue that does not pick a side. Avoid red (reads Hindu-specific), heavy black-and-gold (reads as tacky luxury wedding), and blush pink (reads Western bridal).

Contrast constraint: `--brass` on `--paper` is roughly 2.9:1. Use brass only for rules, seals, borders and display type at 24px+ — never for body text, links or form labels. `--deep` on `--paper` clears 11:1 and carries all small text.

**Typography** — pair deliberately, load from Google Fonts:
- Display: **EB Garamond**, used with restraint — hero, section titles only. Moderate weight, tight tracking. A classical old-style serif carries the authority this business needs (religious rites plus legal registration) and shares a calligraphic lineage with the Arabic face below. Do not substitute a quirky or high-optical-contrast display face; this is a ceremony, not a magazine.
- Body / UI: **Karla** — readable, warm, good in forms, holds up at small sizes on a phone.
- Arabic: **Amiri Quran** for scripture, **Amiri** for any other Arabic. Amiri is a Naskh face that renders full vocalisation (tashkeel) correctly, which most system and web fonts do not. This is a correctness requirement, not a stylistic one.
- Utility: Karla at small size, uppercase, `letter-spacing: 0.12em` for eyebrows, labels and the certificate-style captions. Never apply letter-spacing or `text-transform` to Arabic — it breaks letter joining.

Set a real type scale (roughly 0.875 / 1 / 1.125 / 1.5 / 2.25 / 3.5rem). Generous whitespace. Max content width ~1120px, prose ~66ch.

**Signature element — the registry motif.** Marriage in Australia is equal parts ceremony and *document*. Build the visual identity from the paperwork: a fine double-rule border (thick + hairline, brass) used as the section divider; an eyebrow label above each section set like a form field caption; and one embossed-seal SVG mark that draws its stroke on page load and reappears at reduced scale beside the "Authorised celebrant" trust claim. That seal is the one memorable thing — keep everything around it quiet.

## 3. Scripture treatment

The celebrant is a qazi. One or two Quranic verses belong on this site — but placed so they read as *his* conviction, not as audience targeting. The business serves all faiths; a visitor of any religion should never feel the site was not written for them.

**Do not** place scripture in the hero, in the header, on the enquiry form, or as a repeating decorative motif. Two placements, three at most:

1. **About section, primary.** A calm full-width band on `--sage`, framed in his first-person voice — a short line such as "This is the verse I recite at every nikah I perform." Then:
   - Arabic, `lang="ar" dir="rtl"`, Amiri Quran, ~1.4× the Latin size, `line-height: 2` so the tashkeel has room:
     `وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً`
   - English rendering below in EB Garamond italic, smaller, `--muted`: *And among His signs is that He created for you spouses from among yourselves, so that you may find tranquillity in them, and He placed between you love and mercy.*
   - Reference in the utility face: `Surah Ar-Rum 30:21`
2. **Islamic Nikah service block.** Contextually exact, so it can be quieter — reference and one line of English only, no Arabic band. Suggested: `Surah An-Nur 24:32`.
3. **Footer, optional.** A single short line, small, in `--muted`: `وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ` — *And of all things We created pairs* — Adh-Dhariyat 51:49. Only if the footer does not already feel busy.

Handling rules, treat these as non-negotiable:
- Never set Quranic text over a photograph, never animate it beyond a plain fade, never let it scroll horizontally or sit inside a carousel.
- Never break a verse across an awkward line; give the band enough width and test at 390px.
- Render as real text, never as an image. Verify the Arabic renders with vowel marks intact after the font loads — test with the font blocked, too, and give a sensible Arabic fallback stack.
- Mark both the Arabic and the English rendering with `[VERIFY WITH CLIENT]` in an HTML comment. The client is the scholar; the exact text and translation are his call, and asking him is good client relationship management.
- Use a translation the client approves or one that is clearly out of copyright. Do not paste a modern published translation without checking its licence.

## 4. Sections, in order

1. **Header** — slim, transparent over hero, becomes solid `--paper` with a hairline bottom border on scroll. Logo/wordmark left, anchor nav centre, "Call now" button right. Mobile: hamburger to a full-screen overlay menu.
2. **Hero** — headline that states the differentiator in plain words, not marketing gloss. Subhead covering both religious and legal sides. Two CTAs: **WhatsApp** (primary, `https://wa.me/61475409700`) and **Call** (`tel:+61475409700`). Below them a thin trust strip: authorised celebrant · all faiths · legally registered marriage · Sydney & NSW. Right side (or below on mobile): the celebrant portrait, treated with a subtle brass rule frame — not a plain rounded rectangle.
3. **Faith coverage** — the differentiator section. A quiet grid naming each tradition served: Islamic Nikah, Hindu, Sikh, Christian, interfaith, and non-religious civil ceremonies. Plain text, one line each on what's included. No icons that look like clip art; if you use marks, draw simple geometric ones in the brass accent.
4. **Services** — Nikah ceremony · legal civil marriage · Nikah + civil combined · NOIM lodgement and documentation guidance · registry-style small ceremony · ceremonies at home, venue or mosque/temple. Card-free if possible: use a ruled list with clear hierarchy.
5. **How it works** — a genuine four-step sequence, so numbering is earned: enquire and choose a date → lodge the NOIM and gather documents → confirm ceremony details → ceremony day and certificate. Desktop: horizontal timeline with a brass progress line that fills as the section scrolls into view. Mobile: vertical.
6. **About the celebrant** — the portrait again at larger scale, short first-person paragraph, a short credentials list, and the scripture band described in section 3. **Do not invent credentials, registration numbers, years of experience, or review counts.** Where a fact is unknown, insert a clearly marked `[TO CONFIRM]` placeholder so the client can supply it.
7. **Testimonials** — three, clearly marked as placeholder copy in an HTML comment. Quiet treatment: no star ratings, no avatars.
8. **FAQ** — accordion. Cover: does a Nikah alone make us legally married in Australia (no — a civil ceremony by an authorised celebrant is required); how far ahead must the NOIM be lodged (at least one month and one day before the ceremony, valid up to 18 months); what documents do we need; how many witnesses (two, aged 18+); do you travel; what languages are ceremonies conducted in; how much does it cost (direct to enquiry). Keep answers to two or three plain sentences.
9. **Contact** — enquiry form (name, phone, email, ceremony type select, preferred date, message) with real client-side validation and inline error messages that say what to fix. Wire submission to a `FORM_ENDPOINT` constant at the top of the script with a `mailto:` fallback to mhm.hanieh@gmail.com. Beside it: address (Punchbowl, Sydney NSW), phone, email, service area, and an embedded map iframe for Punchbowl.
10. **Footer** — wordmark, nav, contact, service-area line, copyright 2026.
11. **Sticky mobile action bar** — Call / WhatsApp, visible below 768px once the hero has scrolled past.

## 5. Interactions

Deliberate and few. Every one respects `prefers-reduced-motion: reduce`.

- Page-load sequence: hero elements rise 16px and fade in on a 60ms stagger; the seal SVG draws its stroke over ~900ms.
- Scroll reveals via `IntersectionObserver`, fire once, 12–16px rise, 400ms ease-out. No parallax.
- Header background/border transition on scroll.
- Timeline progress line fills with scroll position through the "How it works" section.
- FAQ accordion animated with `grid-template-rows: 0fr → 1fr`, chevron rotates, `aria-expanded` maintained.
- Hover micro-interactions on buttons and list rows: subtle brass underline draw, no scale-bounce.
- Mobile menu overlay fades and locks body scroll.

## 6. Build requirements

- Single self-contained `index.html` with embedded `<style>` and `<script>` — no build step, deployable to Vercel/Netlify as-is. Structure the CSS in clear token → base → layout → component order so it ports to Next.js later.
- No frameworks, no CSS libraries. Vanilla only.
- Fully responsive, 360px to 1920px. Test the 390px case specifically.
- Accessibility floor: semantic landmarks, one `h1`, visible keyboard focus rings, labelled form fields, `alt` text, colour contrast ≥ 4.5:1 for body text, accordion and menu keyboard-operable.
- SEO: title and meta description targeting "marriage celebrant Sydney", "Nikah celebrant Sydney", "civil marriage celebrant Punchbowl"; Open Graph tags; `LocalBusiness` JSON-LD with the real name, phone, email and Punchbowl locality. No fake `aggregateRating`.
- Performance: system-font fallback stack, `font-display: swap`, lazy-load images below the fold, inline the seal SVG.
- Copy: write it all yourself, in plain, warm, direct English. Short sentences. No "seamless", no "bespoke journey", no em-dash-heavy marketing voice. Write for someone reading on a phone with English as a second language.

## 7. Before you write code

Post a short design plan first: the palette as named hex values, the type roles, a one-paragraph layout concept with a rough ASCII wireframe of the hero, and the signature element. Check each part against the brief — if any part is what you would produce for any generic service business, revise it and say what you changed and why. Then build the full file in one pass, and finish with a self-critique naming three things you would tighten next.
