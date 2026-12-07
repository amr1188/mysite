import { Component, lazy, Suspense, useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ArrowIcon } from './Icons';
import SocialLinks from './SocialLinks';
import TiltCard from './TiltCard';

const Scene3D = lazy(() => import('./Scene3D'));
const EASE = [0.2, 0.7, 0.2, 1];

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function Hero() {
  const { t, theme } = useApp();
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 861px)');
  const heroRef = useRef(null);
  const inView = useInView(heroRef, { margin: '200px', amount: 0.01 });

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 90, damping: 28, mass: 0.3 });
  const portraitY = useTransform(smoothScroll, [0, 700], [0, 70]);
  const parallax = !reduceMotion && isDesktop;
  const showScene = !reduceMotion && isDesktop;

  return (
    <section className="rs-hero" id="home" aria-labelledby="hero-title" ref={heroRef}>
      <div className="rs-hero__scene">
        {showScene ? (
          <SceneBoundary fallback={<div className="scene-static" />}>
            <Suspense fallback={<div className="scene-static" />}>
              <Scene3D active={inView} theme={theme} />
            </Suspense>
          </SceneBoundary>
        ) : (
          <div className="scene-static" />
        )}
      </div>

      <div className="rs-hero__inner rs-wrap">
        <motion.div
          className="rs-hero__copy"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <motion.p
            className="rs-hero__status"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
          >
            <span className="rs-status-dot" aria-hidden="true" />
            {t.hero.status}
          </motion.p>

          <h1 id="hero-title" className="rs-hero__title">
            <span className="rs-hero__line">
              <motion.span
                initial={reduceMotion ? false : { y: '112%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
              >
                {t.hero.titleLine1}
              </motion.span>
            </span>
            <span className="rs-hero__line rs-hero__line--accent">
              <motion.span
                initial={reduceMotion ? false : { y: '112%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
              >
                {t.hero.titleLine2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="rs-hero__lead"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            className="rs-hero__actions"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          >
            <a className="rs-btn rs-btn--signal" href="#projects">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowIcon />
            </a>
            <a className="rs-link" href="#contact">
              {t.hero.ctaSecondary}
              <ArrowIcon />
            </a>
          </motion.div>

          <motion.div
            className="rs-hero__social"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            <span className="rs-hero__social-label">{t.hero.socialAria}</span>
            <SocialLinks ariaLabel={t.hero.socialAria} />
          </motion.div>
        </motion.div>

        <div className="rs-hero__portrait-wrap">
          <div className="rs-hero__orbit" aria-hidden="true">
            <span className="rs-orbit-dot" />
          </div>

          <motion.div
            style={parallax ? { y: portraitY } : undefined}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          >
            <TiltCard className="rs-hero__portrait" max={6}>
              <img
                className="rs-portrait__img"
                src="./amr.jpeg"
                alt={t.hero.portraitAlt}
                width="1024"
                height="1536"
                fetchPriority="high"
              />
              <div className="rs-portrait__meta">
                <span className="rs-mono">{t.hero.portraitCaption}</span>
                <span>{t.hero.portraitNote}</span>
              </div>
            </TiltCard>
          </motion.div>

          <div className="rs-cert-badge">
            <span className="rs-cert-badge__dot" aria-hidden="true" />
            <span>{t.hero.certBadge}</span>
          </div>
        </div>
      </div>

      <a className="rs-hero__scroll" href="#about">
        <span>{t.hero.scrollHint}</span>
        <span className="rs-hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
