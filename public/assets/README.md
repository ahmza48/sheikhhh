# Images

## `celebrant.jpeg` — in place

The celebrant's portrait. Currently a circular crop on a dark ground, which is
why the site frames it as a **circular medallion** with a brass double ring
rather than a rectangle — a 4:5 rectangular crop sliced the circle and left
dark wedges in the corners.

If you replace it, either:

- keep the same circular-on-flat-background style, **or**
- supply a normal rectangular photo and change `.portrait__media` in
  `app/globals.css` back to `aspect-ratio: 4 / 5; border-radius: var(--r-lg)`.

Guidelines either way:

- **Size:** at least 1000px on the short edge. Larger is fine — `next/image`
  generates the responsive sizes and converts to WebP/AVIF automatically.
- **Framing:** face in the upper half, a little headroom.
- **Format:** JPEG. Do not pre-compress heavily; the build pipeline handles it.

If the file is missing the site does not break — both portrait positions fall
back to a framed panel carrying the celebrant's name and title.

---

## `gallery/` — ceremony photographs

The **Ceremonies** section reads these filenames:

| File | Caption shown |
|---|---|
| `gallery/ceremony-01.jpg` | A home nikah, Bankstown |
| `gallery/ceremony-02.jpg` | Witnesses signing |
| `gallery/ceremony-03.jpg` | At the masjid |
| `gallery/ceremony-04.jpg` | A small family nikah |
| `gallery/ceremony-05.jpg` | Recording the mahr |

Captions, filenames and the layout order all live in the `gallery` array in
[`app/lib/site.ts`](../../app/lib/site.ts). Tiles marked `wide: true` span two
columns on desktop, which is what stops the grid reading as a stock photo wall.

- **Aspect:** roughly 4:3 landscape. Wide tiles are cropped to 16:10.
- **Size:** 1600px on the long edge is plenty.
- Any file that is missing renders a **designed placeholder tile**, not a
  broken image, so the section is safe to ship before the photos arrive.

### Before publishing any ceremony photograph

Get **written permission from the couple**. For many families a nikah is a
private religious occasion, and some will not want photographs of the bride
online at all. When in doubt, use photographs that show the paperwork, the
witnesses signing, or the venue rather than faces. Deleting the section
entirely is a perfectly good option if no couple has consented.

---

## `og.jpg` — recommended

The social sharing image, used when the site is pasted into WhatsApp, Facebook
or Messenger. Right now `celebrant.jpeg` is standing in for it.

- **Size:** exactly 1200 × 630px.
- **Content:** the business name and "Nikah & legal marriage, Sydney" set large
  enough to read as a thumbnail, on the deep green background (`#1E3A34`).

After adding it, update the two `images` entries in `app/layout.tsx` to
`/assets/og.jpg`.
