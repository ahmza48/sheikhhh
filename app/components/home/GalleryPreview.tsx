import Image from 'next/image';
import Link from 'next/link';
import HtmlComment from '../HtmlComment';
import SectionHead from '../SectionHead';
import { images } from '../../lib/images';

const captions = [
  'Signing the contract',
  'At the masjid',
  'Family gathered',
  'The mahr recorded',
  'A reception hall',
  'A quiet doorway',
];

export default function GalleryPreview() {
  return (
    <section className="section section--sage" aria-labelledby="preview-title">
      <div className="wrap">
        <SectionHead
          eyebrow="Ceremonies"
          title="Moments from recent nikahs"
          titleId="preview-title"
          intro="Homes, reception halls and masjids across Sydney. Every photograph is published with the couple’s permission."
        />

        <HtmlComment text="[PLACEHOLDER] These six images are random stock photographs from picsum.photos, not ceremonies this celebrant performed. Publishing them under these captions would be misleading. Replace via app/lib/images.ts." />

        <ul className="preview-grid" data-stagger>
          {images.galleryPreview.map((src, i) => (
            <li className="preview" key={src} data-reveal>
              <Image
                src={src}
                alt={captions[i]}
                width={800}
                height={800}
                quality={78}
                sizes="(min-width: 900px) 33vw, 50vw"
              />
              <span className="preview__overlay">
                <span className="preview__caption">{captions[i]}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="section__cta" data-reveal>
          <Link className="btn btn--ghost" href="/gallery">
            View the full gallery
          </Link>
        </p>
      </div>
    </section>
  );
}
