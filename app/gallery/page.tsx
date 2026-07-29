import type { Metadata } from 'next';
import GalleryGrid from '../components/GalleryGrid';
import HtmlComment from '../components/HtmlComment';
import PageHero from '../components/PageHero';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photographs from nikah ceremonies across Sydney — homes, reception halls and masjids. Filter by nikah, civil, combined or venue.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Ceremonies"
        title="Gallery"
        lede="Homes, reception halls and masjids across Sydney. Every photograph published here has the couple’s written permission."
      />

      <section className="section section--flush-top" aria-label="Photographs">
        <div className="wrap">
          <HtmlComment text="[PLACEHOLDER] All 18 photographs are random stock images from picsum.photos. They are not ceremonies this celebrant performed. Publishing them under these captions would be misleading conduct under the Australian Consumer Law. Replace via app/lib/images.ts, or delete this page." />
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
