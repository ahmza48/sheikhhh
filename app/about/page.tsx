import type { Metadata } from 'next';
import Image from 'next/image';
import HtmlComment from '../components/HtmlComment';
import PageHero from '../components/PageHero';
import Portrait from '../components/Portrait';
import Scripture from '../components/Scripture';
import SectionHead from '../components/SectionHead';
import Seal from '../components/Seal';
import { communities, values } from '../lib/content';
import { images } from '../lib/images';
import { credentials, site } from '../lib/site';

export const metadata: Metadata = {
  title: 'About the celebrant',
  description:
    'Abu Anas is a qazi and an authorised marriage celebrant based in Punchbowl, Sydney, performing the nikah and the legal civil marriage together for Muslim families across Sydney and NSW.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The celebrant"
        title={`About ${site.celebrant}`}
        lede="A qazi and an authorised marriage celebrant, based in Punchbowl and working across Sydney and greater NSW."
      />

      {/* --- Bio -------------------------------------------------------- */}
      <section className="section section--flush-top" aria-labelledby="bio-title">
        <div className="wrap">
          <h2 id="bio-title" className="sr-only">
            Biography
          </h2>

          <div className="about__grid">
            <div data-reveal>
              <Portrait alt={`${site.celebrant} performing a nikah in Sydney`} />
            </div>

            <div className="about__body" data-reveal>
              <p className="about__opening">
                My name is {site.celebrant}. I am a qazi and an authorised
                marriage celebrant, based in {site.suburb}.
              </p>
              <p>
                Families come to me wanting two things at once. They want a nikah
                that is correct, and they want a marriage that Australian law
                recognises. I do both. You do not need to book a sheikh for the
                nikah and then find a separate celebrant for the legal side, pay
                two fees, and coordinate two diaries around one afternoon.
              </p>
              <p>
                I sit with each couple before the day. We settle the mahr and
                write it down, because a mahr agreed verbally and remembered
                differently by two families is the beginning of a problem that
                surfaces years later. I speak with the bride on her own to make
                sure she is content with what has been agreed and is entering the
                contract freely. That conversation is not a formality I skip when
                the family is in a hurry.
              </p>
              <p>
                Then I go through the paperwork in plain words. Most of the worry
                families carry is about forms, not about the ceremony — which
                document proves what, whether a translation will be accepted,
                what happens if a birth certificate is still overseas. I check
                every document myself, in front of you, and I would rather find a
                problem three months out than three days out. That part of the
                job is unglamorous and it is the part that most often saves a
                wedding date.
              </p>
              <p>
                I have married couples from many communities across Sydney, in
                living rooms, reception halls and masjids. Every family gets the
                same care and the same seriousness, whether there are eight
                guests or three hundred.
              </p>

              <ul className="creds">
                {credentials.map((cred) => (
                  <li key={cred.label}>
                    {cred.seal ? (
                      <Seal className="seal--sm" />
                    ) : (
                      <span className="creds__dot" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{cred.label}</strong>
                      {cred.body && ` ${cred.body}`}
                      {cred.todo && (
                        <>
                          {cred.body ? ' — ' : ' '}
                          <span className="todo">{cred.todo}</span>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- Values ----------------------------------------------------- */}
      <section className="section section--sage" aria-labelledby="values-title">
        <div className="wrap">
          <SectionHead
            eyebrow="How we work"
            title="Three things that do not move"
            titleId="values-title"
          />

          <ul className="values" data-stagger>
            {values.map((value) => (
              <li className="value" key={value.title} data-reveal>
                <span className="value__mark" aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* --- Communities ------------------------------------------------ */}
      <section className="section" aria-labelledby="community-title">
        <div className="wrap">
          <SectionHead
            eyebrow="Who we serve"
            title="Sydney’s Muslim communities"
            titleId="community-title"
            intro="Sydney’s Muslim families are not one community, and a ceremony that feels right to one family can feel unfamiliar to another. I plan the order of service with you rather than running the same script every time."
          />

          <HtmlComment text="[PLACEHOLDER] Community image is a random stock photograph from picsum.photos. Replace via app/lib/images.ts." />

          <div className="community" data-reveal>
            <div className="community__media">
              <Image
                src={images.aboutCommunity}
                alt="A community gathering in western Sydney"
                width={1400}
                height={900}
                quality={78}
                sizes="(min-width: 900px) 55vw, 100vw"
              />
            </div>

            <div className="community__body">
              <p>
                Families I have married come from across these communities and
                many others. Where a family has customs around the ceremony that
                matter to them, tell me at the first meeting and we will build
                them into the order of service, provided the contract itself
                stays sound.
              </p>
              <ul className="chips">
                {communities.map((c) => (
                  <li className="chip" key={c}>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="community__note">
                Ceremonies are conducted in{' '}
                <span className="todo">[TO CONFIRM: languages]</span>. The words
                Australian law requires must be said in English; everything else
                can be in your family’s language.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Scripture />
    </>
  );
}
