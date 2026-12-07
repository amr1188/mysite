import { useApp } from '../context/AppContext';
import SectionFrame from './SectionFrame';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { ExternalIcon } from './Icons';

export default function Services() {
  const { t } = useApp();

  return (
    <SectionFrame id="services" className="rs-section--alt" ariaLabelledby="services-title">
      <div className="rs-wrap">
        <SectionHeader
          index={t.services.index}
          label={t.services.label}
          title={t.services.title}
          lead={t.services.lead}
          id="services-title"
        />

        <ol className="rs-services">
          {t.services.items.map((service, index) => (
            <Reveal as="li" className="rs-service" key={service.title} delay={index * 0.05}>
              <span className="rs-service__index rs-mono">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="rs-service__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <span className="rs-service__arrow" aria-hidden="true">
                <ExternalIcon />
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </SectionFrame>
  );
}
