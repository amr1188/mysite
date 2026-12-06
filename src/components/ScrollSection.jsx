import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Wraps a page section in a gentle 3D scroll effect:
 * content rises out of depth (translateY) and unwinds a small rotateX as it
 * enters the viewport. The effect is disabled for reduced-motion users and on
 * small screens, where transform cost and reading comfort matter more.
 */
export default function ScrollSection({ id, className = '', children, ariaLabelledby }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 861px)');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.32'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.35,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [6, 0]);
  const y = useTransform(smoothProgress, [0, 1], [56, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.55, 1], [0.45, 1, 1]);

  const animated = !reduceMotion && isDesktop;

  return (
    <section
      ref={ref}
      id={id}
      className={['section', className].filter(Boolean).join(' ')}
      aria-labelledby={ariaLabelledby}
    >
      <motion.div
        className="scroll-scene"
        style={
          animated
            ? {
                rotateX,
                y,
                opacity,
                transformPerspective: 1400,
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
