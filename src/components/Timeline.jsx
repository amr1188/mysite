import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useApp } from '../context/AppContext';
import SectionFrame from './SectionFrame';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Timeline() {
  const { t } = useApp();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.85', 'end 0.55'],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    mass: 0.3,
  });

  return (
    <SectionFrame id="timeline" ariaLabelledby="timeline-title">
      <div className="rs-wrap">
        <SectionHeader
          index={t.timeline.index}
          label={t.timeline.label}
          title={t.timeline.title}
          id="timeline-title"
        />

        <div className="rs-timeline" ref={timelineRef}>
          <div className="rs-timeline__rail" aria-hidden="true">
            <motion.div className="rs-timeline__fill" style={{ scaleY: fill }} />
          </div>

          <ol className="rs-timeline__list">
            {t.timeline.items.map((item, index) => (
              <li className="rs-timeline__item" key={`${item.year}-${item.title}`}>
                <span className="rs-timeline__year rs-mono">{item.year}</span>
                <Reveal className="rs-timeline__card" delay={index * 0.05}>
                  <span className="rs-timeline__node" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionFrame>
  );
}
