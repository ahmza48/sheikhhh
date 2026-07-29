import { faqs, SITE_URL, site } from '../lib/site';

/* LocalBusiness with the real name, phone, email and Punchbowl locality.
   No aggregateRating — there are no verified reviews, and inventing one is
   both dishonest and a Google policy breach. */

export default function StructuredData() {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: 'https://schema.org/ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: site.name,
    description:
      'Nikah and legally registered Australian marriage performed by a qazi and authorised marriage celebrant, based in Punchbowl, Sydney. Islamic ceremony, civil marriage and NOIM lodgement.',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${site.portrait}`,
    telephone: site.phoneE164,
    email: site.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      postalCode: site.postalCode,
      addressCountry: 'AU',
    },
    areaServed: [
      { '@type': 'City', name: 'Sydney' },
      { '@type': 'AdministrativeArea', name: 'New South Wales' },
    ],
    employee: {
      '@type': 'Person',
      name: site.celebrant,
      jobTitle: 'Qazi and authorised marriage celebrant',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Marriage ceremonies',
      itemListElement: [
        'Nikah ceremony',
        'Legal civil marriage',
        'Nikah and civil marriage combined',
        'NOIM lodgement and documentation guidance',
        'Small nikah at short notice',
        'Ceremonies at home, venue or masjid',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs
      // Anything still carrying a placeholder is withheld from search results.
      .filter((item) => !item.a.includes('[TO CONFIRM'))
      .map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}
