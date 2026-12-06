import { useApp } from '../context/AppContext';
import ScrollSection from './ScrollSection';
import SectionHead from './SectionHead';

export default function Skills() {
  const { t } = useApp();

  return (
    <ScrollSection id="skills" className="section-alt" ariaLabelledby="skills-title">
      <div className="wrap">
        <SectionHead
          index={t.skills.index}
          label={t.skills.label}
          title={t.skills.title}
          lead={t.skills.lead}
          id="skills-title"
        />

        <div className="skill-groups">
          {t.skills.groups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ScrollSection>
  );
}
