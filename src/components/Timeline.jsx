import { useApp } from '../context/AppContext';
import ScrollSection from './ScrollSection';
import SectionHead from './SectionHead';

export default function Timeline() {
  const { t } = useApp();

  return (
    <ScrollSection id="timeline" ariaLabelledby="timeline-title">
      <div className="wrap">
        <SectionHead
          index={t.timeline.index}
          label={t.timeline.label}
          title={t.timeline.title}
          id="timeline-title"
        />

        <ol className="timeline-list">
          {t.timeline.items.map((item) => (
            <li key={`${item.year}-${item.title}`}>
              <span className="timeline-year mono">{item.year}</span>
              <div className="timeline-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </ScrollSection>
  );
}
