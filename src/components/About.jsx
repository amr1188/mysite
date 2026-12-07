import { useApp } from '../context/AppContext';
import { site } from '../data/site';
import SectionFrame from './SectionFrame';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function About() {
  const { t } = useApp();

  return (
    <SectionFrame id="about" ariaLabelledby="about-title">
      <div className="rs-wrap">
        <SectionHeader
          index={t.about.index}
          label={t.about.label}
          title={t.about.title}
          lead={t.about.lead}
          id="about-title"
        />

        <div className="rs-about">
          <div className="rs-about__prose">
            {t.about.paragraphs.map((paragraph, index) => (
              <Reveal
                as="p"
                key={paragraph.slice(0, 24)}
                delay={index * 0.05}
              >
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal className="rs-about__panel" delay={0.1}>
            <TiltCard className="rs-credential" max={5}>
              <p className="rs-kicker">{t.about.factsAria}</p>

              <dl className="rs-facts">
                {t.about.facts.map((fact) => (
                  <div className="rs-fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="rs-certs">
                <p className="rs-certs__label">{t.about.certificationsLabel}</p>
                {t.about.certifications.map((certification) => (
                  <div className="rs-cert" key={certification.title}>
                    <span className="rs-cert__mark" aria-hidden="true">AWS</span>
                    <div>
                      <strong>{certification.title}</strong>
                      <span>{certification.issuer}</span>
                    </div>
                  </div>
                ))}
              </div>

              <a className="rs-credential__mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </SectionFrame>
  );
}
