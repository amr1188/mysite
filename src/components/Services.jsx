import { useApp } from '../context/AppContext';
import ScrollSection from './ScrollSection';
import SectionHead from './SectionHead';

export default function Services() {
  const { t } = useApp();

  return (
    <ScrollSection id="services" className="section-alt" ariaLabelledby="services-title">
      <div className="wrap">
        <SectionHead
          index={t.services.index}
          label={t.services.label}
          title={t.services.title}
          lead={t.services.lead}
          id="services-title"
        />

        <ol className="service-list">
          {t.services.items.map((service, index) => (
            <li className="service-row" key={service.title}>
              <span className="service-number mono" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </ScrollSection>
  );
}
