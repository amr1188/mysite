import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.2, 0.7, 0.2, 1];

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  as = 'div',
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Component>
  );
}
