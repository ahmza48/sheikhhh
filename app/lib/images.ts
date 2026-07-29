/* ==========================================================================
   Image registry.

   EVERY external image URL on the site is declared here and nowhere else, so
   the client can swap the whole set for real photography by editing one file.

   ---------------------------------------------------------------------------
   [PLACEHOLDER] READ THIS BEFORE LAUNCH
   ---------------------------------------------------------------------------
   These are RANDOM STOCK PHOTOGRAPHS from picsum.photos. They are not
   photographs of ceremonies this celebrant performed, and they are not even
   pictures of weddings — picsum serves an arbitrary photo per seed.

   Sitting under captions like "At the masjid" they read as genuine work.
   Publishing them as-is would be misleading, and in Australia misleading
   conduct in trade is a breach of the Australian Consumer Law.

   Replace `remote()` calls with real files in /public/assets/ before launch,
   or delete the sections that depend on them.

   The brief originally specified https://source.unsplash.com/WxH/?keyword.
   That endpoint was retired by Unsplash and now returns 503, so the
   documented picsum fallback is used instead. Keywords are kept in the seed
   names purely so each URL is unique and self-describing.
   ---------------------------------------------------------------------------
   ========================================================================== */

/** Random stock photo, unique per seed. Deterministic — same seed, same image. */
export const remote = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

/** The one genuine photograph we have. */
export const REAL_PORTRAIT = '/assets/celebrant.jpeg';

export const images = {
  /* --- Home ------------------------------------------------------------- */
  heroBackdrop: remote('nikah-hero-majlis', 2000, 1200),

  /* --- What the nikah includes (was the faith grid) --------------------- */
  nikahCards: {
    ijab: remote('nikah-ijab-qabul-vow', 900, 700),
    mahr: remote('nikah-mahr-written-deed', 900, 700),
    wali: remote('nikah-wali-consent-talk', 900, 700),
    witnesses: remote('nikah-two-witnesses-sign', 900, 700),
    khutbah: remote('nikah-khutbah-sermon', 900, 700),
    certificate: remote('nikah-certificate-seal', 900, 700),
  },

  /* --- Services (alternating two-column) -------------------------------- */
  services: {
    nikah: remote('service-nikah-contract-day', 1200, 900),
    civil: remote('service-civil-registry-desk', 1200, 900),
    combined: remote('service-combined-same-day', 1200, 900),
    noim: remote('service-noim-paperwork-form', 1200, 900),
    small: remote('service-small-private-nikah', 1200, 900),
    venue: remote('service-venue-home-masjid', 1200, 900),
  },

  /* --- About ------------------------------------------------------------ */
  aboutCommunity: remote('about-sydney-community-hall', 1400, 900),

  /* --- Gallery preview on the home page --------------------------------- */
  galleryPreview: [
    remote('preview-signing-moment', 800, 800),
    remote('preview-masjid-arches', 800, 800),
    remote('preview-family-gathering', 800, 800),
    remote('preview-hands-contract', 800, 800),
    remote('preview-reception-table', 800, 800),
    remote('preview-quiet-doorway', 800, 800),
  ],
} as const;

/* --- Full gallery page: 18 images, every seed unique --------------------- */
export type GalleryCategory = 'nikah' | 'civil' | 'combined' | 'venue';

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

export const galleryPhotos: readonly GalleryPhoto[] = [
  { src: remote('g01-nikah-vows-spoken', 900, 1200), alt: 'The moment the ijab and qabul are spoken', caption: 'Ijab and qabul', category: 'nikah' },
  { src: remote('g02-mahr-recorded-pen', 900, 700), alt: 'The mahr being written into the nikah contract', caption: 'Recording the mahr', category: 'nikah' },
  { src: remote('g03-witnesses-signing-desk', 900, 1000), alt: 'Two witnesses signing the nikah contract', caption: 'Witnesses signing', category: 'nikah' },
  { src: remote('g04-khutbah-address-guests', 900, 800), alt: 'The khutbat un-nikah being delivered', caption: 'Khutbat un-Nikah', category: 'nikah' },
  { src: remote('g05-nikah-certificate-hand', 900, 1150), alt: 'The Islamic marriage certificate handed to the couple', caption: 'The nikah certificate', category: 'nikah' },

  { src: remote('g06-civil-registry-signing', 900, 700), alt: 'Signing the legal marriage certificate', caption: 'The legal signing', category: 'civil' },
  { src: remote('g07-civil-noim-lodged', 900, 1100), alt: 'The Notice of Intended Marriage being completed', caption: 'Lodging the NOIM', category: 'civil' },
  { src: remote('g08-civil-monitum-words', 900, 900), alt: 'The celebrant reading the words required by law', caption: 'The words the law requires', category: 'civil' },
  { src: remote('g09-civil-certificate-copy', 900, 1250), alt: 'The official marriage certificate', caption: 'The official certificate', category: 'civil' },

  { src: remote('g10-combined-same-day-hall', 900, 800), alt: 'A nikah and civil ceremony held on the same afternoon', caption: 'Both, one afternoon', category: 'combined' },
  { src: remote('g11-combined-family-seated', 900, 1150), alt: 'Both families seated for a combined ceremony', caption: 'Both families together', category: 'combined' },
  { src: remote('g12-combined-two-registers', 900, 700), alt: 'The nikah contract and the legal register side by side', caption: 'Two documents, one day', category: 'combined' },
  { src: remote('g13-combined-signing-pair', 900, 1000), alt: 'The couple signing both documents', caption: 'Signing once, not twice', category: 'combined' },

  { src: remote('g14-venue-masjid-interior', 900, 1200), alt: 'A nikah held inside a masjid in western Sydney', caption: 'At the masjid', category: 'venue' },
  { src: remote('g15-venue-family-lounge', 900, 750), alt: 'A nikah held in a family living room', caption: 'A home nikah', category: 'venue' },
  { src: remote('g16-venue-reception-hall', 900, 900), alt: 'A reception hall set for a nikah', caption: 'A reception hall', category: 'venue' },
  { src: remote('g17-venue-garden-outdoor', 900, 1100), alt: 'An outdoor nikah in a Sydney park', caption: 'Outdoors', category: 'venue' },
  { src: remote('g18-venue-quiet-side-room', 900, 800), alt: 'A small private room set for a short nikah', caption: 'A quiet room', category: 'venue' },
];

export const galleryFilters = [
  { id: 'all', label: 'All' },
  { id: 'nikah', label: 'Nikah' },
  { id: 'civil', label: 'Civil' },
  { id: 'combined', label: 'Combined' },
  { id: 'venue', label: 'Venue' },
] as const;
