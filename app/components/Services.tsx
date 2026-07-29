import { services } from '../lib/site';
import SectionHead from './SectionHead';

/* A ruled list, not cards. Hierarchy carries the structure; a brass underline
   draws in along the bottom rule on hover. */

export default function Services() {
  return (
    <section className="section section--sage" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHead eyebrow="What we do" title="Services" titleId="services-title" />

        <ul className="services">
          {services.map((service) => (
            <li className="service" key={service.no} data-reveal>
              <div className="service__inner">
                <span className="service__no" aria-hidden="true">
                  {service.no}
                </span>
                <h3>{service.title}</h3>
                <div className="service__body">
                  <p>{service.body}</p>

                  {'ayah' in service && service.ayah && (
                    /* [VERIFY WITH CLIENT] Reference and English rendering.
                       Contextually exact, so it stays quiet: no Arabic band here. */
                    <div className="service__ayah">
                      &ldquo;{service.ayah.en}&rdquo;
                      <span className="ayah__ref">{service.ayah.ref}</span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
