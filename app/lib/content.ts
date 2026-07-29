/* ==========================================================================
   Long-form page content.

   site.ts holds configuration and short copy shared across the site.
   This file holds the long-form content for the individual pages, so
   site.ts stays readable.
   ========================================================================== */

import { images } from './images';

/* --- Stats bar -------------------------------------------------------------
   [CONFIRM WITH CLIENT] The two numeric claims below are unverified. "500+
   ceremonies" and "10+ years" are factual statements about a real business;
   publishing them without confirmation is misleading conduct under the
   Australian Consumer Law. Confirm both, or change `countTo` to null and the
   figure renders as plain text instead of a counter.
   -------------------------------------------------------------------------- */
export type Stat = {
  countTo: number | null;
  suffix: string;
  value: string;
  label: string;
  confirm?: boolean;
};

export const stats: readonly Stat[] = [
  { countTo: 500, suffix: '+', value: '500+', label: 'Ceremonies performed', confirm: true },
  { countTo: 10, suffix: '+', value: '10+', label: 'Years serving Sydney', confirm: true },
  { countTo: null, suffix: '', value: 'Qazi-led', label: 'Every nikah, without exception' },
  { countTo: 100, suffix: '%', value: '100%', label: 'Legally registered marriages' },
];

/* --- Services: full two-column sections ---------------------------------- */
export type ServiceDetail = {
  slug: string;
  no: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  body: readonly string[];
  includes: readonly string[];
};

export const serviceDetails: readonly ServiceDetail[] = [
  {
    slug: 'nikah',
    no: '01',
    title: 'The Nikah ceremony',
    lede: 'The full Islamic marriage contract, performed by a qazi.',
    image: images.services.nikah,
    imageAlt: 'A nikah contract being signed',
    body: [
      'The nikah is a contract before it is a celebration, and it is treated that way here. Before the day I meet both parties, separately where that is appropriate, and go through what the contract actually commits each of them to. Nothing is assumed and nothing is rushed. If either party has a condition they want written into the contract, that is discussed and recorded properly rather than agreed verbally and forgotten.',
      'On the day the ceremony itself is short. I deliver the khutbat un-nikah, kept brief and in language the family can follow, and explain the meaning as I go so that guests who do not speak Arabic are not left guessing. The ijab and qabul are then spoken clearly enough for the two witnesses to hear without straining, because that is the point of having them there.',
      'I speak with the bride privately beforehand to confirm she is entering the contract freely and is content with what has been agreed. This is not a formality I skip when the family is in a hurry. If she is not content, we stop, and I will say so plainly to whoever needs to hear it.',
      'You leave with a written Islamic marriage certificate on the day. That certificate records the mahr, names the witnesses and is signed by all parties. It is a religious document, separate from the government certificate, and I will explain exactly what each one does and does not do.',
    ],
    includes: [
      'A meeting before the day to settle the contract',
      'A private conversation with the bride to confirm consent',
      'Khutbat un-Nikah, kept short and explained',
      'Ijab and qabul before two adult Muslim witnesses',
      'The mahr agreed and recorded in writing',
      'A written Islamic marriage certificate on the day',
    ],
  },
  {
    slug: 'civil',
    no: '02',
    title: 'Legal civil marriage',
    lede: 'The ceremony Australian law requires, registered with BDM.',
    image: images.services.civil,
    imageAlt: 'Signing the legal marriage register',
    body: [
      'A nikah alone does not make you married under Australian law. For the marriage to be legally recognised, an authorised marriage celebrant must perform the ceremony, a Notice of Intended Marriage must have been lodged beforehand, and two witnesses aged eighteen or over must be present and able to understand what is happening.',
      'The legal ceremony has a required form. Certain words must be said, in English, by the celebrant and by each of you. I will tell you exactly what those words are in advance so nobody is caught off guard on the day, and I keep the rest of the ceremony as short or as full as you want it. Some couples want ten minutes; others want readings and a longer address. Both are fine.',
      'If either party does not understand English well enough to follow the ceremony, the law requires an accredited interpreter to be present and to sign a statutory declaration. I will tell you if this applies to you and how to arrange it, rather than letting it become a problem on the day.',
      'After the ceremony you sign three certificates, and I lodge the paperwork with the New South Wales Registry of Births, Deaths and Marriages within fourteen days. The certificate you receive from me on the day is a ceremonial one. The legal certificate you will need for a passport, a visa or a bank is ordered separately from the Registry, and I will show you how to do that.',
    ],
    includes: [
      'Confirmation you are legally free to marry',
      'The words required by the Marriage Act 1961',
      'Two witnesses, both aged eighteen or over',
      'Three certificates signed on the day',
      'Registration lodged with NSW BDM within 14 days',
      'Guidance on ordering your official certificate',
    ],
  },
  {
    slug: 'combined',
    no: '03',
    title: 'Nikah and civil marriage together',
    lede: 'Both ceremonies, same day, same place, one fee.',
    image: images.services.combined,
    imageAlt: 'A combined nikah and civil ceremony',
    body: [
      'This is what most families book, and it is the reason this practice exists. Ordinarily a couple books a sheikh for the nikah and then finds a separate authorised celebrant for the legal ceremony. That means two bookings, two fees, two sets of scheduling, and often two different days. Because I am both a qazi and an authorised marriage celebrant, it is one appointment.',
      'On the day the two ceremonies run back to back in a single sitting. I perform the nikah first, in full, with the khutbah, the ijab and qabul and the two witnesses. Immediately afterwards, in front of the same guests and using the same two witnesses, I conduct the legal ceremony and we sign the government certificates.',
      'The same two adult witnesses can serve for both, so you do not need to organise four people or explain to anyone why they are being asked to sign twice. From the family’s point of view it reads as one continuous ceremony, which is usually how they want to remember it.',
      'You leave with both documents: the Islamic marriage certificate and the ceremonial marriage certificate, with the legal registration lodged on your behalf. There is no second appointment at a registry office, no separate trip into the city, and no gap during which you are married in one sense but not the other.',
    ],
    includes: [
      'Both ceremonies in one continuous sitting',
      'One booking and one fee, not two',
      'The same two witnesses for both',
      'Islamic and ceremonial certificates on the day',
      'Legal registration lodged for you',
      'No second appointment at a registry office',
    ],
  },
  {
    slug: 'noim',
    no: '04',
    title: 'NOIM lodgement and document help',
    lede: 'The paperwork, handled properly and early.',
    image: images.services.noim,
    imageAlt: 'The Notice of Intended Marriage being completed',
    body: [
      'The Notice of Intended Marriage is the form that makes everything else possible, and it is where most weddings run into trouble. It must reach your celebrant at least one month and one day before the ceremony. Once lodged it stays valid for eighteen months. Miss the window and the date moves, so this is the first thing we deal with.',
      'We complete the form together rather than my sending it to you to figure out. Both of you need proof of date and place of birth, which means a birth certificate or a passport, plus photo identification. If either of you has been married before, I need to see the divorce order or the death certificate. If a document is not in English, it needs a NAATI-accredited translation, and I will tell you where to get one.',
      'I check every document myself, in front of you, before the notice is lodged. If something is missing or wrong I would rather find it three months out than three days out. This part of the job is unglamorous and it is the part that most often saves a wedding.',
      'If your date is closer than one month and one day, call me before you assume it cannot be done. A prescribed authority can shorten the time in limited circumstances, and there is a defined list of what counts. I will tell you honestly whether your situation is on that list rather than taking a booking and hoping.',
    ],
    includes: [
      'The NOIM completed together, not posted to you',
      'A clear list of the documents you must bring',
      'Every document checked in person before lodgement',
      'Guidance on NAATI translations where needed',
      'Honest advice on shortening of time applications',
      'A declaration of no legal impediment before the day',
    ],
  },
  {
    slug: 'small',
    no: '05',
    title: 'Small nikah at short notice',
    lede: 'The couple, the wali and two witnesses. Fifteen minutes.',
    image: images.services.small,
    imageAlt: 'A small private nikah',
    body: [
      'Not every nikah is a large event. Some families want the contract made quietly, with only the people who must be there, and no reception at all. Others are working around a visa deadline, a family illness or someone travelling. None of that makes the ceremony any less serious, and it does not get a lesser version of the service.',
      'A small nikah takes roughly fifteen minutes from start to finish. The couple, the wali where one is acting, and two adult Muslim witnesses. I still deliver the khutbah, though a shorter one, and the mahr is still agreed and written down properly. The contract is identical to the one made at a ceremony of two hundred guests.',
      'These can be held at my premises in Punchbowl, at your home, or at a quiet room in a venue. Evenings and weekends are usually possible. If you also need the legal ceremony, that can run immediately afterwards provided the NOIM was lodged in time.',
      'People sometimes feel they need to apologise for wanting something small. There is no need. A nikah is valid because the contract is sound, not because of the size of the gathering.',
    ],
    includes: [
      'Around fifteen minutes from start to finish',
      'Couple, wali and two witnesses',
      'The same contract as any larger ceremony',
      'A shortened khutbah, still explained',
      'Evenings and weekends usually available',
      'Legal ceremony can follow immediately',
    ],
  },
  {
    slug: 'venue',
    no: '06',
    title: 'At your home, your venue or your masjid',
    lede: 'I travel across Sydney and greater NSW.',
    image: images.services.venue,
    imageAlt: 'A nikah held at a family home',
    body: [
      'I come to you. A living room, a reception hall, a masjid, a backyard or a park. There is no requirement that a nikah be held in a particular building, and for a lot of families the living room is exactly right — the older relatives can attend, nobody has to travel, and it costs nothing to hire.',
      'For a masjid ceremony I will liaise with the masjid administration about timing, particularly around the prayer schedule, so that the ceremony is not squeezed between two jama’ahs. For a reception venue I will speak with the coordinator in advance about where the signing table goes and how much quiet is needed for the ijab and qabul to be heard by the witnesses.',
      'Practically, all I need is somewhere the two witnesses can clearly hear what is said, and a flat surface to sign on. Everything else is preference. If you are planning outdoors, have a wet-weather alternative, because paperwork and rain do not mix.',
      'I am based in Punchbowl and travel across Sydney and greater NSW, including Bankstown, Lakemba, Auburn, Greenacre, Liverpool, Parramatta and Blacktown. Tell me the address when you enquire and I will confirm availability and any travel cost up front rather than adding it later.',
    ],
    includes: [
      'Homes, reception halls, masjids, parks',
      'Liaison with masjid administration on timing',
      'Coordination with your venue on the signing',
      'Travel across Sydney and greater NSW',
      'Travel cost confirmed up front, never added later',
      'Wet-weather advice for outdoor ceremonies',
    ],
  },
];

/* --- Pricing ---------------------------------------------------------------
   [CONFIRM WITH CLIENT] Every amount below is a placeholder. Do not publish
   real-looking prices that have not been confirmed.
   -------------------------------------------------------------------------- */
export type PricingTier = {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: readonly string[];
  featured?: boolean;
};

export const pricingTiers: readonly PricingTier[] = [
  {
    name: 'Nikah only',
    price: '[CONFIRM WITH CLIENT]',
    cadence: 'flat fee',
    summary: 'The Islamic ceremony on its own, for couples handling the legal side separately or later.',
    features: [
      'Pre-ceremony meeting',
      'Private confirmation of consent',
      'Khutbat un-Nikah',
      'Mahr agreed and recorded',
      'Islamic marriage certificate',
      'Punchbowl or your venue',
    ],
  },
  {
    name: 'Nikah + civil marriage',
    price: '[CONFIRM WITH CLIENT]',
    cadence: 'flat fee',
    summary: 'Both ceremonies on the same day, in one sitting. What most families book.',
    features: [
      'Everything in Nikah only',
      'NOIM completed and lodged',
      'Every document checked in person',
      'Legal ceremony immediately after',
      'Both certificates on the day',
      'Registration lodged with NSW BDM',
    ],
    featured: true,
  },
  {
    name: 'Small nikah',
    price: '[CONFIRM WITH CLIENT]',
    cadence: 'flat fee',
    summary: 'Couple, wali and two witnesses. Around fifteen minutes, at short notice where possible.',
    features: [
      'Around fifteen minutes',
      'Shortened khutbah, still explained',
      'Mahr agreed and recorded',
      'Islamic marriage certificate',
      'Evenings and weekends',
      'Legal ceremony can be added',
    ],
  },
];

/* --- About: values -------------------------------------------------------- */
export const values = [
  {
    title: 'Dignity',
    body: 'A nikah is not a transaction to be processed. Every family gets the same care whether there are eight guests or three hundred, and nobody is hurried through a contract they have not understood. If the bride is not content, we stop, and I will say so to whoever needs to hear it.',
  },
  {
    title: 'Clarity',
    body: 'Most of the worry families carry is about forms, not about the ceremony. I explain the paperwork in plain words, in your language where I can, and I tell you what a document does and does not do. You will never be told "it is fine" without being told why.',
  },
  {
    title: 'Compliance',
    body: 'I am authorised under the Marriage Act 1961, and I do not cut corners with the law to make a date work. If something cannot be done in the time available I will tell you that plainly, and tell you what can be done instead.',
  },
] as const;

/* --- About: communities served -------------------------------------------- */
export const communities = [
  'Lebanese',
  'Pakistani',
  'Bangladeshi',
  'Afghan',
  'Fijian',
  'Indian',
  'Turkish',
  'Indonesian',
  'Somali',
  'Iraqi',
  'Syrian',
  'Malaysian',
] as const;

/* --- FAQ: 20+ questions in four groups ------------------------------------ */
export type FaqGroup = {
  heading: string;
  intro: string;
  items: readonly { q: string; a: string }[];
};

export const faqGroups: readonly FaqGroup[] = [
  {
    heading: 'Legal requirements',
    intro: 'What Australian law asks of you, in plain words.',
    items: [
      {
        q: 'Does a Nikah on its own make us legally married in Australia?',
        a: 'No. A nikah is a religious marriage. To be married under Australian law an authorised marriage celebrant must perform the ceremony, a Notice of Intended Marriage must be lodged beforehand, and two witnesses aged eighteen or over must be present. I can do both on the same day, so you only need one booking.',
      },
      {
        q: 'How far ahead do we lodge the NOIM?',
        a: 'The Notice of Intended Marriage must reach your celebrant at least one month and one day before the ceremony. Once lodged it stays valid for eighteen months. If your date is sooner than a month, call me before assuming it cannot be done.',
      },
      {
        q: 'What documents do we need?',
        a: 'Both of you need proof of date and place of birth, which means a birth certificate or a passport, plus photo identification. If either of you was married before, bring the divorce order or the death certificate. Documents not in English need a NAATI-accredited translation.',
      },
      {
        q: 'How many witnesses do we need?',
        a: 'Two, and both must be eighteen or over. They must understand what is happening and sign the certificate. The same two adult Muslim witnesses can serve for both the nikah and the legal marriage, so you do not need four people.',
      },
      {
        q: 'Can the date be brought forward if we are inside the one month?',
        a: 'Sometimes. A prescribed authority can shorten the time in limited circumstances, and there is a defined list of what qualifies. I will tell you honestly whether your situation is on that list rather than taking a booking and hoping.',
      },
      {
        q: 'What if one of us is not an Australian citizen?',
        a: 'Citizenship is not required to marry in Australia, and neither is permanent residency. You do need valid identification and, if you were married before, proof that the previous marriage has ended. Marrying here does not by itself grant a visa.',
      },
      {
        q: 'What if one of us does not speak English?',
        a: 'The words the law requires must be said in English. If a person marrying cannot understand the ceremony in English, the law requires an accredited interpreter to be present and to sign a statutory declaration. I will tell you how to arrange one.',
      },
      {
        q: 'When do we get the official marriage certificate?',
        a: 'The certificate you receive from me on the day is a ceremonial one. I lodge your registration with the NSW Registry of Births, Deaths and Marriages within fourteen days. The legal certificate you need for a passport, visa or bank is ordered from the Registry separately, and I will show you how.',
      },
    ],
  },
  {
    heading: 'The ceremony',
    intro: 'What actually happens on the day.',
    items: [
      {
        q: 'How long does the ceremony take?',
        a: 'A small nikah takes around fifteen minutes. A nikah with a khutbah and a full gathering usually runs thirty to forty minutes. If the legal ceremony follows immediately, add about ten minutes for the signing.',
      },
      {
        q: 'What is said during the nikah?',
        a: 'I deliver the khutbat un-nikah, kept short and explained as I go so guests who do not speak Arabic can follow. Then the ijab and qabul are spoken clearly enough for the two witnesses to hear. After that the contract is signed.',
      },
      {
        q: 'How is the mahr handled?',
        a: 'The mahr is agreed between the parties before the day and written into the nikah contract, whether it is paid immediately or deferred. It is the bride’s right and belongs to her alone. Putting it in writing is what prevents disagreement years later.',
      },
      {
        q: 'Can the nikah be held without the wali present?',
        a: 'Speak to me about your situation. I will explain what is required and what the options are, and I will not proceed with anything that is not correct. I also speak with the bride privately to confirm her consent freely before the contract is made.',
      },
      {
        q: 'Do you speak to the bride separately?',
        a: 'Yes, always, and it is not something I skip when the family is in a hurry. I confirm she is entering the contract freely and is content with what has been agreed. If she is not, we stop.',
      },
      {
        q: 'Can we write our own conditions into the contract?',
        a: 'Conditions can be included provided they are lawful and both parties agree. Bring them to the pre-ceremony meeting so they can be worded properly and recorded, rather than agreed verbally on the day and forgotten.',
      },
      {
        q: 'Where can the ceremony be held?',
        a: 'A home, a reception hall, a masjid, a backyard or a park. All I need is somewhere the two witnesses can clearly hear what is said and a flat surface to sign on. If you are planning outdoors, have a wet-weather alternative.',
      },
    ],
  },
  {
    heading: 'The nikah in Islam',
    intro: 'Questions families ask about how the contract is made.',
    items: [
      {
        q: 'What makes a nikah valid?',
        a: 'In short: a clear offer and acceptance between the parties, agreed mahr, and two adult Muslim witnesses who can hear it. Everything else — the gathering, the food, the clothes — is custom, not condition.',
      },
      {
        q: 'Do you conduct ceremonies for non-Muslim couples?',
        a: 'This practice is for Muslim couples. If you are looking for a non-religious civil ceremony only, I can point you toward a celebrant who does that work.',
      },
      {
        q: 'What if one party has reverted to Islam recently?',
        a: 'That is not an obstacle. Bring any documentation you have from the masjid or organisation involved, and we will discuss it at the pre-ceremony meeting so nothing is uncertain on the day.',
      },
      {
        q: 'Can the ceremony be conducted in our family’s language?',
        a: '[TO CONFIRM: the languages the celebrant conducts ceremonies in.] The words Australian law requires must be said in English. Everything else can be in your language, and I explain each step to family members in plain words.',
      },
      {
        q: 'Do you provide the Islamic marriage certificate?',
        a: 'Yes, on the day. It records the mahr, names the witnesses and is signed by all parties. It is a religious document and is separate from the government certificate. I will explain what each one does and does not do.',
      },
    ],
  },
  {
    heading: 'Bookings and fees',
    intro: 'Cost, availability and how to secure a date.',
    items: [
      {
        q: 'How much does it cost?',
        a: 'It depends on the type of ceremony, where it is held and the date. Send an enquiry or call and I will give you one clear price with nothing hidden. Travel cost, if any, is confirmed up front rather than added later. The first conversation costs nothing.',
      },
      {
        q: 'Do you travel to us?',
        a: 'Yes. I am based in Punchbowl and travel across Sydney and greater NSW, including Bankstown, Lakemba, Auburn, Greenacre, Liverpool, Parramatta and Blacktown. Tell me the address when you enquire.',
      },
      {
        q: 'How far in advance should we book?',
        a: 'As early as you can, and at minimum far enough ahead to lodge the NOIM one month and one day before the date. Weekends and the period around Eid book out first.',
      },
      {
        q: 'Are evenings and weekends available?',
        a: 'Usually, yes. Tell me the time you have in mind when you enquire and I will confirm. For a masjid ceremony I will also check the prayer schedule so you are not squeezed between two jama’ahs.',
      },
      {
        q: 'How do we secure the date?',
        a: 'Send the enquiry form, call, or send a WhatsApp message. I will confirm the date is free, tell you what your ceremony needs, and set a time for the pre-ceremony meeting where we complete the NOIM.',
      },
    ],
  },
];

/* --- Testimonials: 12 cards ------------------------------------------------
   PLACEHOLDER COPY. Not one of these is real. Replace every one with a
   genuine comment from a real couple, with their written permission, or
   delete the page. Publishing invented testimonials is a breach of the
   Australian Consumer Law.
   -------------------------------------------------------------------------- */
export type Testimonial = {
  quote: string;
  who: string;
  where: string;
  ceremony: string;
};

export const testimonialsFull: readonly Testimonial[] = [
  { quote: 'We wanted the nikah done properly and the legal paperwork done once. He handled both and explained every form to my father, in Arabic, until my father was satisfied.', who: '[PLACEHOLDER]', where: 'Bankstown', ceremony: 'Nikah + civil marriage' },
  { quote: 'He sat with my daughter alone and made sure she was content before anything was signed. That mattered to us more than anything else on the day.', who: '[PLACEHOLDER]', where: 'Lakemba', ceremony: 'Nikah only' },
  { quote: 'We had four weeks. He told us honestly what was possible, lodged the notice the same week, and everything was ready on the day.', who: '[PLACEHOLDER]', where: 'Liverpool', ceremony: 'Nikah + civil marriage' },
  { quote: 'My husband is on a bridging visa and we were worried the paperwork would be complicated. He checked every document in front of us and told us exactly what was needed.', who: '[PLACEHOLDER]', where: 'Auburn', ceremony: 'Nikah + civil marriage' },
  { quote: 'The mahr was written down properly, which my mother insisted on. Two years later there has never been a question about it.', who: '[PLACEHOLDER]', where: 'Greenacre', ceremony: 'Nikah only' },
  { quote: 'We only wanted something small. Six people in my aunt’s living room. He gave it the same seriousness he would give a hall of three hundred.', who: '[PLACEHOLDER]', where: 'Punchbowl', ceremony: 'Small nikah' },
  { quote: 'He came to the masjid and worked around the prayer times so nobody felt rushed between jama’ahs. That took a lot of organising off us.', who: '[PLACEHOLDER]', where: 'Rooty Hill', ceremony: 'Nikah only' },
  { quote: 'He explained the khutbah as he went, so my husband’s side of the family could follow what was happening. They still mention it.', who: '[PLACEHOLDER]', where: 'Parramatta', ceremony: 'Nikah + civil marriage' },
  { quote: 'We found out our birth certificate translation was not accepted. He caught it two months out, not two days out.', who: '[PLACEHOLDER]', where: 'Blacktown', ceremony: 'NOIM and documents' },
  { quote: 'One booking, one fee, one afternoon. We did not have to explain to anyone why they were signing twice.', who: '[PLACEHOLDER]', where: 'Bankstown', ceremony: 'Nikah + civil marriage' },
  { quote: 'My father passed away three weeks before the date. He rearranged everything without us having to ask twice.', who: '[PLACEHOLDER]', where: 'Wiley Park', ceremony: 'Small nikah' },
  { quote: 'Straight answers about cost from the first phone call. Nothing appeared afterwards that we had not been told about.', who: '[PLACEHOLDER]', where: 'Campbelltown', ceremony: 'Nikah + civil marriage' },
];

/* --- Contact: how did you hear about us ----------------------------------- */
export const referralSources = [
  'Google search',
  'Recommended by family or friends',
  'Our masjid',
  'Facebook or Instagram',
  'Married a couple we know',
  'Other',
] as const;
