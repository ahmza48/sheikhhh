# Qazi Marriage Celebrant

Marketing site for a qazi and authorised marriage celebrant in Punchbowl,
Sydney. Seven pages. Next.js 15 (App Router), TypeScript, vanilla CSS. No UI
framework, no CSS library.

| Route | Page |
|---|---|
| `/` | Home — hero, stats, nikah breakdown, services, process, gallery preview, scripture, testimonials |
| `/services` | Six services as alternating two-column sections, plus three pricing tiers |
| `/gallery` | 18 photographs, masonry, category filters, lightbox |
| `/about` | Bio, credentials, values, communities served, scripture band |
| `/testimonials` | Twelve cards plus a review CTA band |
| `/faq` | 25 questions across four groups |
| `/contact` | Eight-field enquiry form, contact panel, OpenStreetMap embed |

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run typecheck
```

Deploys to Vercel or Netlify with no configuration.

---

## Before this goes live

Everything below is deliberately unfinished. Each item renders visibly on the
page so it cannot ship by accident.

### 1. Add the portrait

See [`public/assets/README.md`](public/assets/README.md). Without it both
portrait positions show a framed name panel instead.

### 2. Fill in the `[TO CONFIRM]` fields

All in [`app/lib/site.ts`](app/lib/site.ts):

| Where | What is missing |
|---|---|
| `credentials` | Celebrant registration number |
| `credentials` | Qazi qualification and institution |
| `credentials` | Year he started serving Sydney families |
| `credentials` | Languages ceremonies are conducted in |
| `content.ts` `faqGroups` | Languages, in the "family's language" answer |
| `content.ts` `stats` | Ceremonies performed, years serving Sydney |
| `content.ts` `pricingTiers` | All three amounts |

**Do not invent any of these.** No registration number, no years of
experience, no review counts. If a fact is not confirmed by the client, it does
not go on the site.

### 3. Replace every photograph — this one is not optional

**Every image on the site except the celebrant's portrait is a random stock
photograph from picsum.photos.** They are not ceremonies this celebrant
performed, and they are not even pictures of weddings — picsum serves an
arbitrary photo per seed. Sitting under captions like "At the masjid" they
read as genuine work.

Publishing them as-is would be misleading, and in Australia misleading conduct
in trade breaches the Australian Consumer Law.

Every URL is declared in one file, [`app/lib/images.ts`](app/lib/images.ts),
so the whole set swaps in one edit. Each is also marked `[PLACEHOLDER]` in the
rendered HTML.

> The brief specified `https://source.unsplash.com/WxH/?keyword`. That endpoint
> was retired by Unsplash and returns **503**, so the documented picsum
> fallback is used instead. The keywords survive only inside the seed names,
> which keeps every URL unique and self-describing.

**Get written permission from the couple before publishing any real
photograph.** For many families a nikah is a private religious occasion, and
some will not want photographs of the bride online at all. Photographs of the
paperwork, the witnesses signing or the venue carry most of the same trust
with none of the risk. Deleting the gallery is a perfectly good option.

### 3b. Confirm or remove the numeric claims

The stats bar on the home page counts up to **500+ ceremonies** and **10+
years**. Both are unverified placeholders in
[`app/lib/content.ts`](app/lib/content.ts). They are factual claims about a
real business — confirm them, or set `countTo` to `null` and supply wording
that is true.

The three pricing tiers show `[CONFIRM WITH CLIENT]` in place of amounts; the
card structure is otherwise complete. The Google review button on
`/testimonials` points at a placeholder `placeid`.

### 4. Replace the testimonials

All **twelve** quotes in `testimonialsFull` are invented for layout purposes
and marked `[PLACEHOLDER]` in the rendered HTML. Replace every one with a real
comment from a real couple, with their written permission, or delete the page.
Publishing invented testimonials is both dishonest and, in Australia, a breach
of the ACL.

### 5. Fill in the remaining `[TO CONFIRM]` copy

The languages line appears in three places: the credentials list on `/about`,
the community note below it, and one FAQ answer.

### 6. Have the client check the scripture

Three placements, each marked `[VERIFY WITH CLIENT]` in the page source:

1. The **Ar-Rum 30:21** band in `Scripture.tsx`, framed as the celebrant's own
   words rather than as audience targeting.
2. The **An-Nur 24:32** reference in the first service block.
3. The **Adh-Dhariyat 51:49** line in the footer.

The client is the scholar. The exact Arabic wording and the translation are his
call, not ours. The English renderings were written for this site in plain
language — they are not copies of any published translation, so no licence is
involved. If he would rather use a specific published translation, check that
translation's licence before using it.

The Arabic is real text, never an image, marked `lang="ar" dir="rtl"` and set in
Amiri Quran, which renders full vocalisation. The fallback stack contains only
faces that also render tashkeel correctly.

### 7. Set the domain and the form endpoint

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://the-real-domain.com.au
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

`NEXT_PUBLIC_SITE_URL` feeds the canonical URL, Open Graph tags and the
`LocalBusiness` JSON-LD.

`NEXT_PUBLIC_FORM_ENDPOINT` accepts a JSON `POST`. Leave it unset and the
enquiry form falls back to opening the visitor's email client with everything
pre-filled — so the form always works, even before the endpoint exists. The
same fallback catches a failed request.

---

## How it is put together

```
app/
  layout.tsx              metadata, fonts, and the shared shell
  globals.css             the whole design system
  page.tsx                Home
  services/ about/ gallery/ testimonials/ faq/ contact/
  lib/site.ts             config and short copy
  lib/content.ts          long-form page content
  lib/images.ts           every external image URL, in one place
  components/             one file per section
public/assets/            client-supplied images
```

**All copy lives in `app/lib/`**, not in the markup, so it can be edited
without touching components.

**The header, footer, sticky bar and reveal observer live in `layout.tsx`**, so
all seven pages share one shell by construction rather than by copy-paste.
There is no way for one page to drift from the others.

**The active nav link** comes from `usePathname()`, not
`window.location.pathname`, so it stays correct across client-side navigation
rather than only on a hard page load.

**`globals.css` is ordered** tokens → base → layout → components → motion →
responsive → reduced-motion → print.

### Design decisions worth knowing

**Palette.** Deep eucalyptus `#1E3A34` with brass `#B08D57`. Green and gold
reads as Australian national colour without waving a flag, and green carries
positive weight in Islamic visual culture. Red, heavy black-and-gold and blush
pink are all deliberately absent.

`--muted` is `#5C6D67`, not the `#6B7C77` originally specified. The original
measures 4.09:1 on `--paper` and 3.93:1 on `--sage`, which fails the 4.5:1
body-text floor on every caption and description on the page. It is darkened
along the same hue to 5.09:1 / 4.76:1. The original is kept as `--muted-brand`
for non-text use.

`--brass` is 2.9:1 on paper, so it never carries text — only rules, seals,
borders and the 6px lozenge marks. Hover states that would have used brass type
use a brass underline instead.

**The seal.** A thick brass ring and a hairline ring — the section divider's
double rule, closed into a circle — around two interlocking circles. It draws
its stroke on load, stamped on the corner of the portrait like a seal on a
document, and returns at 30px beside the "Authorised marriage celebrant" line.
It appears exactly twice. When the portrait is missing, the fallback panel uses
the double rule rather than a third seal.

**The registry motif.** Marriage in Australia is equal parts ceremony and
document, so every section opens with a double brass rule and prints its label
*beneath* it, the way a caption sits under a signature line on a form.

**No cards.** Services, the nikah breakdown and the recent-nikahs record are
ruled lists. That is what a registry schedule looks like.

**The portrait is a medallion, not a rectangle.** The supplied photograph is a
circular crop on a flat dark ground; forcing it into a 4:5 rectangle sliced the
circle and left dark wedges in the corners. The frame is circular instead, ringed
with the same double rule used as the section divider.

**Gallery captions sit on a scrim, not on the photograph.** The client uploads
images we cannot see in advance, so the gradient is tuned to hold 4.5:1 for the
caption even over a pure-white image — measured at 11.1:1 in the worst case by
sampling real rendered pixels, not by trusting the CSS.

### Accessibility

Verified in-browser, not assumed: one `h1`, semantic landmarks, every field
labelled, every image with `alt`, the map iframe titled, visible focus rings,
and **zero contrast failures** measured across every text node on the page.

The mobile menu and the gallery lightbox both trap focus, close on Escape,
return focus to the element that opened them, and lock body scroll. The
lightbox is a labelled `role="dialog"` with `aria-modal`. The FAQ maintains
`aria-expanded`, hides collapsed answers from screen readers via `visibility`,
and supports Arrow keys, Home and End.

Every interactive target clears the 44 x 44px touch floor, verified by
measuring rendered bounding boxes at 390px.

Every animation respects `prefers-reduced-motion: reduce`. Reveal styles are
scoped to a `.js` class set synchronously in `<head>`, so nothing is ever left
invisible if scripting fails.

Verified across **all seven routes** in a real browser at 360, 390, 768, 1024,
1440 and 1920px: no horizontal overflow, **zero contrast failures**, **zero**
touch targets under 44px, one `h1` per page, no image without `alt`, no
unlabelled field, and identical tokens, fonts, header and footer everywhere.

Interactions verified per route: the header solidifies past 80px, the mobile
overlay opens on all seven pages and locks scroll, the stats counter runs once
on scroll-in, gallery filters and the lightbox (prev/next, arrow keys, Escape,
backdrop, focus restore) work, the FAQ animates `0fr → 1fr` with the chevron
at 180°, and the contact form validates all seven required fields with a brass
border and a specific message each.
