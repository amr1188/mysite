import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { site } from '../data/site';
import { ArrowIcon } from './Icons';

const EASE = [0.22, 0.61, 0.36, 1];

export default function Hero() {
  const { t } = useApp();
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 861px)');
  const heroRef = useRef(null);

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 100, damping: 30, mass: 0.3 });
  const portraitY = useTransform(smoothScroll, [0, 700], [0, 80]);
  const parallax = !reduceMotion && isDesktop;

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" ref={heroRef}>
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
