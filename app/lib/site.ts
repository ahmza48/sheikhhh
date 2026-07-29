/* ==========================================================================
   Site configuration and copy.

   Everything the client is likely to change lives here, not in the markup.
   Items the client must supply are marked [TO CONFIRM] and render visibly so
   they cannot be shipped by accident.
   ========================================================================== */

/**
 * Enquiry form endpoint. Leave empty and the form falls back to opening the
 * visitor's email client with the enquiry pre-filled.
 *
 * Set NEXT_PUBLIC_FORM_ENDPOINT in .env.local for Formspree, Netlify Forms,
 * Basin, or your own /api route.
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? '';

/** [TO CONFIRM] Replace with the live domain before launch. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://qazimarriagecelebrant.com.au';

export const site = {
  name: 'Qazi Marriage Celebrant',
  celebrant: 'Abu Anas',
  role: 'Qazi & authorised marriage celebrant',
  tagline:
    'Nikah and legally registered Australian marriage, by one qazi.',
  phoneDisplay: '0475 409 700',
  phoneHref: 'tel:+61475409700',
  phoneE164: '+61475409700',
  whatsapp: 'https://wa.me/61475409700',
  email: 'mhm.hanieh@gmail.com',
  suburb: 'Punchbowl',
  addressLocality: 'Punchbowl',
  addressRegion: 'NSW',
  postalCode: '2196',
  serviceArea: 'All of Sydney and greater NSW',
  portrait: '/assets/celebrant.jpeg',
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;

export const trustPoints = [
  'Authorised celebrant',
  'Nikah performed by a qazi',
  'Legally registered marriage',
  'Sydney & NSW',
] as const;

/* --- What your Nikah includes -------------------------------------------- */
export const nikahElements = [
  {
    title: 'Ijab and qabul',
    body: 'The offer and the acceptance, said clearly by both parties and heard by everyone present. This is what makes the nikah a nikah.',
  },
  {
    title: 'Mahr agreed and written',
    body: 'The mahr is settled before the day and recorded in writing, so there is no confusion later. It is the bride’s right and hers alone.',
  },
  {
    title: 'Wali and consent',
    body: 'I speak with the bride privately to confirm her consent freely, and I work with the wali where one is acting. Nobody is rushed.',
  },
  {
    title: 'Two witnesses',
    body: 'Two adult Muslim witnesses for the nikah. The same two can sign the legal certificate, so you do not need four people.',
  },
  {
    title: 'Khutbat un-Nikah',
    body: 'The sermon before the contract, kept short and in language your family can follow. I explain the meaning as I go.',
  },
  {
    title: 'Nikah certificate',
    body: 'You receive a written Islamic marriage certificate on the day, separate from the government marriage certificate.',
  },
] as const;

/* --- Services ------------------------------------------------------------- */
export const services = [
  {
    no: '01',
    title: 'Nikah ceremony',
    body: 'The full religious ceremony performed by a qazi, with the mahr recorded and two witnesses present. You receive a Nikah certificate on the day.',
    ayah: {
      en: 'Marry those among you who are single.',
      ref: 'Surah An-Nur 24:32',
    },
  },
  {
    no: '02',
    title: 'Legal civil marriage',
    body: 'The ceremony Australian law requires, performed by an authorised celebrant. Your marriage is registered with Births, Deaths and Marriages.',
  },
  {
    no: '03',
    title: 'Nikah and civil marriage together',
    body: 'Both on the same day, in the same place, for one fee. This is what most families ask for. One booking, no second appointment, no second celebrant.',
  },
  {
    no: '04',
    title: 'NOIM lodgement and document help',
    body: 'We complete the Notice of Intended Marriage together and I tell you exactly which documents to bring. If something is missing I will say so early.',
  },
  {
    no: '05',
    title: 'Small nikah at short notice',
    body: 'Just the couple, the wali and two witnesses. Around fifteen minutes. Private, correct, and fully legal.',
  },
  {
    no: '06',
    title: 'At your home, your venue or your masjid',
    body: 'I come to you. Living room, reception hall, masjid or backyard. Tell me the address when you enquire and I will confirm.',
  },
] as const;

/* --- How it works --------------------------------------------------------- */
export const steps = [
  {
    label: 'Step one',
    title: 'Enquire and pick a date',
    body: 'Call, WhatsApp or send the form. I check the date is free and tell you what your nikah needs. This conversation costs nothing.',
  },
  {
    label: 'Step two',
    title: 'Lodge the NOIM',
    body: 'We complete the Notice of Intended Marriage together. It must be lodged at least one month and one day before the ceremony.',
  },
  {
    label: 'Step three',
    title: 'Agree the mahr and details',
    body: 'We settle the mahr in writing, confirm the wali and the two witnesses, and agree the order of the ceremony. Nothing is left to the day.',
  },
  {
    label: 'Step four',
    title: 'Nikah day and certificates',
    body: 'I perform the nikah and the legal ceremony. You sign, and I lodge the paperwork with the Registry of Births, Deaths and Marriages within 14 days.',
  },
] as const;

/* --- About ---------------------------------------------------------------- */
export type Credential = {
  label: string;
  body: string;
  todo: string;
  /** Marks the row the reduced-scale seal sits beside. */
  seal?: boolean;
};

export const credentials: readonly Credential[] = [
  {
    seal: true,
    label: 'Authorised marriage celebrant',
    body: 'registered under the Marriage Act 1961',
    todo: '[TO CONFIRM: celebrant registration number]',
  },
  {
    label: 'Qazi',
    body: '',
    todo: '[TO CONFIRM: qualification and institution]',
  },
  {
    label: 'Serving Sydney families since',
    body: '',
    todo: '[TO CONFIRM: year]',
  },
  {
    label: 'Ceremonies conducted in',
    body: '',
    todo: '[TO CONFIRM: languages]',
  },
  {
    label: 'Service area',
    body: 'all of Sydney and greater NSW, including Punchbowl, Bankstown, Lakemba, Auburn, Greenacre, Liverpool, Parramatta and Blacktown',
    todo: '',
  },
];

/* --- Trust band ------------------------------------------------------------
   Qualitative by design. No fabricated counts, no invented years. The two
   [TO CONFIRM] values render visibly until the client supplies them.
   -------------------------------------------------------------------------- */
export const trustBand = [
  { value: 'Same day', label: 'Nikah and legal marriage together' },
  { value: '[TO CONFIRM]', label: 'Nikahs performed across Sydney' },
  { value: '7 days', label: 'Available, including evenings' },
  { value: '[TO CONFIRM]', label: 'Languages spoken' },
] as const;

/* --- Ceremonies gallery ----------------------------------------------------
   Drop photographs into /public/assets/gallery/ using these filenames. Any
   image that is missing renders a designed placeholder tile instead of a
   broken image, so the section is safe to ship before the photos arrive.

   Get written permission from the couple before publishing any photograph of
   them. For many families this is a private religious occasion.
   -------------------------------------------------------------------------- */
export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  /** Tiles marked wide span two columns on desktop. */
  wide?: boolean;
};

export const gallery: readonly GalleryItem[] = [
  {
    src: '/assets/celebrant.jpeg',
    alt: 'Abu Anas conducting a nikah ceremony',
    caption: 'Signing the nikah contract',
    wide: true,
  },
  {
    src: '/assets/gallery/ceremony-01.jpg',
    alt: 'A nikah ceremony held at a family home in Sydney',
    caption: 'A home nikah, Bankstown',
  },
  {
    src: '/assets/gallery/ceremony-02.jpg',
    alt: 'The couple and their two witnesses signing the marriage certificate',
    caption: 'Witnesses signing',
  },
  {
    src: '/assets/gallery/ceremony-03.jpg',
    alt: 'A nikah held at a masjid in western Sydney',
    caption: 'At the masjid',
  },
  {
    src: '/assets/gallery/ceremony-04.jpg',
    alt: 'A small nikah with immediate family only',
    caption: 'A small family nikah',
    wide: true,
  },
  {
    src: '/assets/gallery/ceremony-05.jpg',
    alt: 'The mahr agreement being recorded in writing',
    caption: 'Recording the mahr',
  },
];

/* --- Recent nikahs ---------------------------------------------------------
   PLACEHOLDER DATA. Every entry below is invented for layout purposes.
   Replace with real ceremonies, or delete the section entirely, before
   launch. Never publish a couple's details without their permission — use
   first names only, or no names at all.
   -------------------------------------------------------------------------- */
export const recentNikahs = [
  { month: 'June', year: '2026', type: 'Nikah + civil marriage', where: 'Punchbowl', note: 'Held at the family home with forty guests, both ceremonies on the same afternoon.' },
  { month: 'May', year: '2026', type: 'Nikah only', where: 'Lakemba', note: 'Masjid nikah after Jumu’ah, with the couple’s civil ceremony booked for later in the year.' },
  { month: 'May', year: '2026', type: 'Small nikah', where: 'Auburn', note: 'The couple, the wali and two witnesses. Fifteen minutes, start to finish.' },
  { month: 'April', year: '2026', type: 'Nikah + civil marriage', where: 'Parramatta', note: 'A reception-hall ceremony conducted in two languages so both families could follow.' },
] as const;

/* --- Testimonials ---------------------------------------------------------
   PLACEHOLDER COPY. None of these are real. Replace every one with a genuine
   comment from a real couple, with their permission, before launch.
   Do not publish invented testimonials.
   -------------------------------------------------------------------------- */
export const testimonials = [
  {
    quote:
      'We wanted the nikah done properly and the legal paperwork done once. He handled both and explained every form to my father.',
    who: '[PLACEHOLDER]',
    where: 'Bankstown, 2025',
  },
  {
    quote:
      'He sat with my daughter alone and made sure she was content before anything was signed. That mattered to us more than anything.',
    who: '[PLACEHOLDER]',
    where: 'Lakemba, 2025',
  },
  {
    quote:
      'We had four weeks. He told us honestly what was possible, lodged the notice the same week, and everything was ready on the day.',
    who: '[PLACEHOLDER]',
    where: 'Liverpool, 2025',
  },
] as const;

/* --- FAQ ------------------------------------------------------------------ */
export const faqs = [
  {
    q: 'Does a Nikah on its own make us legally married in Australia?',
    a: 'No. A Nikah is a religious marriage. To be married under Australian law, an authorised marriage celebrant must perform the ceremony, a Notice of Intended Marriage must be lodged first, and two witnesses must be present. I can do both on the same day, so you only need one booking.',
  },
  {
    q: 'How far ahead do we lodge the NOIM?',
    a: 'The Notice of Intended Marriage must reach your celebrant at least one month and one day before the ceremony. Once lodged it stays valid for 18 months. If your date is sooner than a month, call me. In limited cases a shortening of time can be applied for, and I will tell you honestly whether it applies to you.',
  },
  {
    q: 'What documents do we need?',
    a: 'Both of you need proof of date and place of birth, which is a birth certificate or a passport, plus photo identification. If either of you was married before, bring the divorce order or the death certificate. If a document is not in English, bring a NAATI-accredited translation. I check everything before the day.',
  },
  {
    q: 'How many witnesses do we need?',
    a: 'Two, and both must be 18 or over. They must understand what is happening and sign the certificate. The same two adult Muslim witnesses can serve for both the nikah and the legal marriage, so you do not need to arrange four people.',
  },
  {
    q: 'Can the nikah be held without the wali present?',
    a: 'Speak to me about your situation. I will explain what is required and what the options are, and I will not proceed with anything that is not correct. I also speak with the bride privately to confirm her consent freely before the contract is made.',
  },
  {
    q: 'How is the mahr handled?',
    a: 'The mahr is agreed between the parties before the day and written into the nikah contract, whether it is paid immediately or deferred. It is the bride’s right and belongs to her alone. Having it in writing avoids disagreement later.',
  },
  {
    q: 'Do you travel to us?',
    a: 'Yes. I am based in Punchbowl and I travel across Sydney and greater NSW. Homes, reception venues, masjids and parks. Tell me the address when you enquire and I will confirm.',
  },
  {
    q: 'What languages are ceremonies conducted in?',
    a: '[TO CONFIRM: the languages the celebrant conducts ceremonies in.] The words Australian law requires must be said in English. Everything else can be in your language, and I explain each step to family members in plain words. If a person marrying does not understand English, the law requires an interpreter, and I will tell you how to arrange one.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on the type of ceremony, where it is held and the date. Send an enquiry below or call, and I will give you one clear price with nothing hidden. The first conversation costs nothing.',
  },
] as const;

/* --- Ceremony type options for the enquiry form --------------------------- */
export const ceremonyTypes = [
  'Nikah only',
  'Legal civil marriage only',
  'Nikah and civil marriage together',
  'Small nikah at short notice',
  'Not sure yet',
] as const;
