import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

/**
 * Mouse-driven 3D tilt. Only enabled on desktop and when motion is allowed.
 * The card keeps its layout box; only the transform changes.
 */
export default function TiltCard({ children, className = '', max = 7, ...rest }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 861px)');

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [max, -max]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-max, max]), {
    stiffness: 140,
    damping: 18,
  });

  const enabled = !reduceMotion && isDesktop;

  const handleMove = (event) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={['tilt-card', className].filter(Boolean).join(' ')}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        enabled
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1100,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </motion.div>
  );
}
