import { useApp } from '../context/AppContext';
import { site } from '../data/site';
import ScrollSection from './ScrollSection';
import SectionHead from './SectionHead';

export default function About() {
  const { t } = useApp();

  return (
    <ScrollSection id="about" ariaLabelledby="about-title">
      <div className="wrap">
        <SectionHead
          index={t.about.index}
          label={t.about.label}
          title={t.about.title}
          lead={t.about.lead}
          id="about-title"
        />

        <div className="about-grid">
          <div className="prose">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <aside className="facts" aria-label={t.about.factsAria}>
            <dl>
              {t.about.facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </aside>
        </div>
      </div>
    </ScrollSection>
  );
}
