import { useApp } from '../context/AppContext';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTION_IDS = ['about', 'skills', 'timeline', 'services', 'projects', 'contact'];

export default function SectionRail() {
  const { t } = useApp();
  const active = useScrollSpy(SECTION_IDS);

  const labels = {
    about: t.nav.about,
    skills: t.nav.skills,
    timeline: t.timeline.label,
    services: t.nav.services,
    projects: t.nav.projects,
    contact: t.nav.contact,
  };

  return (
    <nav className="section-rail" aria-label={t.nav.aria}>
      {SECTION_IDS.map((id, index) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? 'true' : undefined}
        >
          <span className="rail-dot" aria-hidden="true" />
          <span className="rail-label">
            {String(index + 1).padStart(2, '0')} · {labels[id]}
          </span>
        </a>
      ))}
    </nav>
  );
}
