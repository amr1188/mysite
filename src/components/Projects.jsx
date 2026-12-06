import { useApp } from '../context/AppContext';
import ScrollSection from './ScrollSection';
import SectionHead from './SectionHead';
import { ExternalIcon } from './Icons';

export default function Projects() {
  const { t } = useApp();

  return (
    <ScrollSection id="projects" ariaLabelledby="projects-title">
      <div className="wrap">
        <SectionHead
          index={t.projects.index}
          label={t.projects.label}
          title={t.projects.title}
          lead={t.projects.lead}
          id="projects-title"
        />

        <div className="work-list">
          {t.projects.items.map((project) => {
            const Row = project.href ? 'a' : 'article';
            const linkProps = project.href
              ? { href: project.href, target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <Row className="work-row" key={`${project.year}-${project.title}`} {...linkProps}>
                <div className="work-meta">
                  <span className="mono">{project.year}</span>
                  <span className="work-kind">{project.kind}</span>
                </div>

                <div className="work-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tag-row">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                {project.href ? (
                  <span className="work-link" aria-hidden="true">
                    <ExternalIcon />
                  </span>
                ) : null}
              </Row>
            );
          })}
        </div>

        <p className="work-note">
          <span>{t.projects.note}</span>
          <a
            className="text-link"
            href={t.projects.noteHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.projects.noteLink}
            <ExternalIcon />
          </a>
        </p>
      </div>
    </ScrollSection>
  );
}
