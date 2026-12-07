import { useApp } from '../context/AppContext';
import SectionFrame from './SectionFrame';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { CloudIcon, CodeIcon, ContainerIcon, TerminalIcon } from './Icons';

const GROUP_ICONS = [CloudIcon, ContainerIcon, TerminalIcon, CodeIcon];
const SPANS = ['rs-skill--wide', 'rs-skill--narrow', 'rs-skill--narrow', 'rs-skill--wide'];

export default function Skills() {
  const { t } = useApp();

  return (
    <SectionFrame id="skills" className="rs-section--alt" ariaLabelledby="skills-title">
      <div className="rs-wrap">
        <SectionHeader
          index={t.skills.index}
          label={t.skills.label}
          title={t.skills.title}
          lead={t.skills.lead}
          id="skills-title"
        />

        <div className="rs-skills">
          {t.skills.groups.map((group, index) => {
            const Icon = GROUP_ICONS[index] || CodeIcon;
            return (
              <Reveal
                key={group.title}
                className={`rs-skill ${SPANS[index] || SPANS[0]}`}
                delay={index * 0.06}
              >
                <TiltCard className="rs-skill__card" max={6}>
                  <div className="rs-skill__top">
                    <span className="rs-skill__index rs-mono">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="rs-skill__icon" aria-hidden="true">
                      <Icon />
                    </span>
                  </div>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionFrame>
  );
}
