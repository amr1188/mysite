import { useApp } from '../context/AppContext';
import SectionFrame from './SectionFrame';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { ArrowIcon, ExternalIcon } from './Icons';

function SignalVisual() {
  return (
    <svg className="rs-signal" viewBox="0 0 320 320" aria-hidden="true" focusable="false">
      <circle className="rs-signal__ring" cx="160" cy="160" r="142" />
      <circle className="rs-signal__ring rs-signal__ring--accent" cx="160" cy="160" r="104" />
      <circle className="rs-signal__ring" cx="160" cy="160" r="66" />
      <path className="rs-signal__cross" d="M160 6v308M6 160h308" />
      <g className="rs-signal__orbit">
        <circle className="rs-signal__dot" cx="160" cy="18" r="5" />
        <circle className="rs-signal__dot" cx="160" cy="302" r="4" />
        <circle className="rs-signal__dot" cx="18" cy="160" r="4" />
      </g>
      <circle className="rs-signal__core" cx="160" cy="160" r="7" />
    </svg>
  );
}

export default function Projects() {
  const { t } = useApp();
  const [featured, ...secondary] = t.projects.items;

  return (
    <SectionFrame id="projects" ariaLabelledby="projects-title">
      <div className="rs-wrap">
        <SectionHeader
          index={t.projects.index}
          label={t.projects.label}
          title={t.projects.title}
          lead={t.projects.lead}
          id="projects-title"
        />

        {featured ? (
          <Reveal className="rs-project-feature-wrap">
            <TiltCard className="rs-project-feature" max={5}>
              <a
                className="rs-project-feature__link"
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="rs-project-feature__body">
                  <div className="rs-project-feature__meta">
                    <span className="rs-project-feature__badge">{t.projects.featuredLabel}</span>
                    <span className="rs-mono">{featured.year}</span>
                    <span>{featured.kind}</span>
                  </div>

                  <h3>{featured.title}</h3>
                  <p>{featured.description}</p>

                  <ul className="rs-tags">
                    {featured.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <span className="rs-project-feature__cta">
                    {t.projects.viewRepo}
                    <ArrowIcon />
                  </span>
                </div>

                <div className="rs-project-signal" aria-hidden="true">
                  <SignalVisual />
                </div>
              </a>
            </TiltCard>
          </Reveal>
        ) : null}

        <div className="rs-project-secondary">
          {secondary.map((project, index) => (
            <Reveal key={project.title} className="rs-project-card-wrap" delay={index * 0.06}>
              <a
                className="rs-project-card"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="rs-project-card__top rs-mono">
                  <span>{project.year}</span>
                  <span>{project.kind}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="rs-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <span className="rs-project-card__arrow" aria-hidden="true">
                  <ExternalIcon />
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal className="rs-project-note" delay={0.1}>
            <p>{t.projects.note}</p>
            <a
              className="rs-link"
              href={t.projects.noteHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.projects.noteLink}
              <ExternalIcon />
            </a>
          </Reveal>
        </div>
      </div>
    </SectionFrame>
  );
}
