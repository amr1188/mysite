import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * A real scroll-linked 3D frame for a section: the content rises and unwinds
 * from a small rotateX as it enters, then settles at identity. The section
 * itself stays untransformed so page width and clipping remain predictable.
 */
export default function SectionFrame({ id, className = '', children, ariaLabelledby }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 861px)');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.35'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.35,
  });

  const rotateX = useTransform(smooth, [0, 1], [8, 0]);
  const y = useTransform(smooth, [0, 1], [80, 0]);
  const scale = useTransform(smooth, [0, 1], [0.98, 1]);
  const enabled = !reduceMotion && isDesktop;

  return (
    <section
      ref={ref}
      id={id}
      className={['rs-section', className].filter(Boolean).join(' ')}
      aria-labelledby={ariaLabelledby}
    >
      <motion.div
        className="rs-section__scene"
        style={
          enabled
            ? {
                rotateX,
                y,
                scale,
                transformPerspective: 1500,
                transformOrigin: 'top center',
              }
            : undefined
        }
      >
        {children}
      </motion.div>
    </section>
  );
}
