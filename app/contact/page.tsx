import type { Metadata } from 'next';
import EnquiryForm from '../components/EnquiryForm';
import PageHero from '../components/PageHero';
import { PhoneIcon, WhatsAppIcon } from '../components/Icons';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Enquire about a nikah or legal marriage in Sydney. Call or WhatsApp 0475 409 700, or send the enquiry form. Based in Punchbowl, servicing Sydney and greater NSW.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Enquire"
        title="Tell us about your nikah"
        lede="Fill in the form and we will reply, usually within a day. If you would rather speak now, call or send a WhatsApp message."
      />

      <section className="section section--flush-top" aria-label="Contact">
        <div className="wrap">
          <div className="contact__grid">
            <div data-reveal>
              <EnquiryForm />
            </div>

            <aside className="infopanel" data-reveal aria-label="Contact details">
              <div className="infopanel__actions">
                <a
                  className="btn btn--brass btn--block btn--lg"
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={20} />
                  WhatsApp {site.phoneDisplay}
                </a>
                <a className="btn btn--block btn--lg" href={site.phoneHref}>
                  <PhoneIcon size={19} />
                  Call {site.phoneDisplay}
                </a>
              </div>

              <dl className="details">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>
                    {site.addressLocality}, Sydney {site.addressRegion}{' '}
                    {site.postalCode}
                  </dd>
                </div>
                <div>
                  <dt>Service area</dt>
                  <dd>
                    {site.serviceArea} — including Bankstown, Lakemba, Auburn,
                    Greenacre, Liverpool, Parramatta and Blacktown.
                  </dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd>
                    Seven days, including evenings. For a masjid ceremony we will
                    also check the prayer schedule.
                  </dd>
                </div>
              </dl>

              <div className="map map--brass">
                <iframe
                  title="Map showing Punchbowl, Sydney NSW"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=151.04,-33.95,151.07,-33.92&layer=mapnik"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="map__note">
                <a
                  href="https://www.openstreetmap.org/#map=14/-33.935/151.055"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View a larger map
                </a>{' '}
                &middot; map data &copy; OpenStreetMap contributors
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
