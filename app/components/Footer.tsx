import Link from 'next/link';
import { nav, site } from '../lib/site';
import HtmlComment from './HtmlComment';

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link className="wordmark" href="/" aria-label={`${site.name}, home`}>
              <span className="wordmark__name">{site.name}</span>
              <span className="wordmark__sub">
                {site.suburb} &middot; Sydney &middot; NSW
              </span>
            </Link>
            <p className="footer__tag">
              Nikah and legally registered Australian marriage, performed by a qazi.
              We cater for all your marriage needs.
            </p>

            {/* Third and last scripture placement. One short line, small, quiet. */}
            <HtmlComment text="[VERIFY WITH CLIENT] Arabic text and English rendering below." />
            <div className="footer__ayah">
              <span className="ar" lang="ar" dir="rtl">
                وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ
              </span>
              <span className="en">
                And of all things We created pairs &mdash; Adh-Dhariyat 51:49
              </span>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="footer__h">Pages</h2>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer__h">Contact</h2>
            <ul className="footer__list">
              <li>
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                {site.addressLocality}, Sydney {site.addressRegion} {site.postalCode}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__base">
          <span>&copy; 2026 {site.name}. All rights reserved.</span>
          <span>Servicing Sydney and greater NSW.</span>
        </div>
      </div>
    </footer>
  );
}
