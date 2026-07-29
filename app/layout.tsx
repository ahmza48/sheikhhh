import type { Metadata, Viewport } from 'next';
import { Amiri, Amiri_Quran, EB_Garamond, Karla } from 'next/font/google';
import ActionBar from './components/ActionBar';
import Footer from './components/Footer';
import Header from './components/Header';
import RevealObserver from './components/RevealObserver';
import StructuredData from './components/StructuredData';
import { SITE_URL, site } from './lib/site';
import './globals.css';

/* ==========================================================================
   Fonts. Self-hosted by next/font at build time: no runtime request to
   Google, no layout shift, `display: swap` on every face.

   EB Garamond  — display. A classical old-style serif carries the authority
                  this business needs and shares a calligraphic lineage with
                  the Naskh face below.
   Karla        — body and UI. Readable, warm, holds up small on a phone.
   Amiri Quran  — scripture. Renders full vocalisation (tashkeel) correctly,
                  which most system and web fonts do not. This is a
                  correctness requirement, not a stylistic one.
   Amiri        — any other Arabic.
   ========================================================================== */
const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-eb-garamond',
});

const karla = Karla({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-karla',
});

/* adjustFontFallback is off for both Arabic faces on purpose. next/font would
   otherwise synthesise a metric-matched fallback from a Latin system font and
   insert it ahead of the stack in globals.css. That stack is chosen for
   correctness — every face in it renders full tashkeel — and a Latin metric
   fallback does not. Vocalisation matters more here than the small CLS win. */
const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-amiri',
  adjustFontFallback: false,
});

const amiriQuran = Amiri_Quran({
  subsets: ['arabic'],
  weight: '400',
  display: 'swap',
  variable: '--font-amiri-quran',
  adjustFontFallback: false,
});

const description =
  'Nikah and legally registered Australian marriage by one qazi. Based in Punchbowl, Sydney. Islamic marriage ceremony, civil marriage celebrant and NOIM help across Sydney and NSW.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      'Nikah Celebrant Sydney | Islamic & Legal Marriage — Qazi Marriage Celebrant',
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    'nikah celebrant Sydney',
    'marriage celebrant Sydney',
    'civil marriage celebrant Punchbowl',
    'Islamic marriage celebrant Sydney',
    'qazi Sydney',
    'muslim marriage celebrant NSW',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: '/',
    siteName: site.name,
    title: 'Nikah Celebrant Sydney | Islamic & Legal Marriage',
    description,
    /* [TO CONFIRM] Supply a purpose-made 1200x630 image at /assets/og.jpg.
       The portrait is a stand-in until then. */
    images: [
      {
        url: site.portrait,
        width: 1200,
        height: 630,
        alt: `${site.name}, Punchbowl, Sydney`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nikah Celebrant Sydney | Islamic & Legal Marriage',
    description,
    images: [site.portrait],
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231E3A34'/%3E%3Cg fill='none' stroke='%23B08D57' stroke-width='5'%3E%3Ccircle cx='50' cy='50' r='40'/%3E%3Ccircle cx='43' cy='50' r='14'/%3E%3Ccircle cx='57' cy='50' r='14'/%3E%3C/g%3E%3C/svg%3E",
        type: 'image/svg+xml',
      },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1E3A34',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-AU"
      className={`${ebGaramond.variable} ${karla.variable} ${amiri.variable} ${amiriQuran.variable}`}
    >
      <head>
        {/* Set synchronously so scroll-reveal elements are never left invisible
            when scripting is unavailable. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body>
        {/* The shell lives here, so every one of the seven pages gets an
            identical header, footer, sticky bar and reveal observer by
            construction rather than by copy-paste. */}
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />

        <main id="main">{children}</main>

        <Footer />
        <ActionBar />

        <RevealObserver />
        <StructuredData />
      </body>
    </html>
  );
}
