import { Component, lazy, Suspense, useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { site } from '../data/site';
import { ArrowIcon } from './Icons';

const Scene3D = lazy(() => import('./Scene3D'));
const EASE = [0.22, 0.61, 0.36, 1];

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
  const smoothScroll = useSpring(scrollY, { stiffness: 100, damping: 30, mass: 0.3 });
  const portraitY = useTransform(smoothScroll, [0, 700], [0, 80]);
  const parallax = !reduceMotion && isDesktop;
  const showScene = !reduceMotion && isDesktop;

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero-scene">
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

      <div className="wrap hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="status-line">
            <span className="status-dot" aria-hidden="true" />
            <span>{t.hero.status}</span>
          </p>

          <h1 id="hero-title" className="hero-title">
            <span>{t.hero.titleLine1}</span>
            <span className="hero-title-soft">{t.hero.titleLine2}</span>
          </h1>

          <p className="hero-lead">{t.hero.lead}</p>

          <div className="hero-actions">
            <a className="btn btn-solid" href="#projects">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowIcon />
            </a>
            <a className="text-link" href="#contact">
              {t.hero.ctaSecondary}
            </a>
          </div>

          <ul className="social-row" aria-label={t.hero.socialAria}>
            {site.socials.map((social) => (
              <li key={social.id}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.figure
          className="portrait"
          style={parallax ? { y: portraitY } : undefined}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <img
            src="./amr.jpeg"
            alt={t.hero.portraitAlt}
            width="1024"
            height="1536"
            fetchPriority="high"
          />
          <figcaption>
            <span className="mono">{t.hero.portraitCaption}</span>
            <span>{t.hero.portraitNote}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
