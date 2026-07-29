import Image from 'next/image';
import Link from 'next/link';
import HtmlComment from '../HtmlComment';
import SectionHead from '../SectionHead';
import { images } from '../../lib/images';

/* The differentiator grid. Each card carries a photograph rather than text
   alone, with the brass lozenge kept as the shared mark so no element of the
   contract is presented as more important than another. */

const cards = [
  { key: 'ijab', title: 'Ijab and qabul', body: 'The offer and the acceptance, spoken clearly enough for the two witnesses to hear without straining. This is what makes the nikah a nikah.', img: images.nikahCards.ijab },
  { key: 'mahr', title: 'Mahr agreed and written', body: 'Settled before the day and recorded in the contract, whether paid immediately or deferred. It is the bride’s right and hers alone.', img: images.nikahCards.mahr },
  { key: 'wali', title: 'Wali and consent', body: 'I speak with the bride privately to confirm she is content and entering freely. If she is not, we stop. Nobody is hurried.', img: images.nikahCards.wali },
  { key: 'witnesses', title: 'Two witnesses', body: 'Two adult Muslim witnesses for the nikah. The same two can sign the legal certificate, so you do not need four people.', img: images.nikahCards.witnesses },
  { key: 'khutbah', title: 'Khutbat un-Nikah', body: 'The sermon before the contract, kept short and explained as I go so guests who do not speak Arabic can follow.', img: images.nikahCards.khutbah },
  { key: 'certificate', title: 'Nikah certificate', body: 'A written Islamic marriage certificate on the day, recording the mahr and naming the witnesses. Separate from the government one.', img: images.nikahCards.certificate },
];

export default function NikahCards() {
  return (
    <section className="section" id="nikah" aria-labelledby="nikah-title">
      <div className="wrap">
        <SectionHead
          eyebrow="What your Nikah includes"
          title="The Nikah, done properly."
          titleId="nikah-title"
          intro="A nikah is a contract, not a formality. Every part of it is checked and written down before the day, so nothing is rushed and nothing is assumed."
        />

        <HtmlComment text="[PLACEHOLDER] All six card images are random stock photographs from picsum.photos. Replace via app/lib/images.ts before launch." />

        <ul className="cards" data-stagger>
          {cards.map((card) => (
            <li className="card" key={card.key} data-reveal>
              <div className="card__media">
                <Image
                  src={card.img}
                  alt=""
                  width={900}
                  height={700}
                  quality={78}
                  sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw"
                />
              </div>
              <div className="card__body">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="section__cta" data-reveal>
          <Link className="btn btn--ghost" href="/services">
            See what each service includes
          </Link>
        </p>
      </div>
    </section>
  );
}
