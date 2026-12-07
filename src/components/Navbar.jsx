import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { MoonIcon, SunIcon } from './Icons';

const NAV_IDS = ['about', 'skills', 'timeline', 'services', 'projects', 'contact'];
const DESKTOP_BREAKPOINT = 980;

export default function Navbar() {
  const { t, theme, toggleLang, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const menuButtonRef = useRef(null);
  const active = useScrollSpy(NAV_IDS);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > DESKTOP_BREAKPOINT) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const links = [
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'timeline', label: t.timeline.label },
    { id: 'services', label: t.nav.services },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <>
      <header className={`rs-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <div className="rs-nav__inner rs-wrap">
          <a className="rs-nav__brand" href="#home" aria-label={t.ui.homeAria}>
            <span className="rs-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" focusable="false">
                <path d="M8 24 16 8l8 16M11 18h10" />
              </svg>
            </span>
            <span className="rs-brand-text">
              <span className="rs-brand-name">{t.brand.name}</span>
              <span className="rs-brand-meta">{t.brand.meta}</span>
            </span>
          </a>

          <nav
            id="site-nav"
            className={`rs-nav__links${open ? ' is-open' : ''}`}
            aria-label={t.nav.aria}
          >
            {links.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rs-nav__link"
                aria-current={active === link.id ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="rs-nav__index">{String(index + 1).padStart(2, '0')}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="rs-nav__actions">
            <button
              className="rs-nav__pill"
              type="button"
              onClick={toggleLang}
              aria-label={t.ui.langAria}
            >
              {t.ui.langButton}
            </button>

            <button
              className="rs-nav__icon"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark}
            >
              {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            </button>

            <button
              ref={menuButtonRef}
              className="rs-nav__burger"
              type="button"
              aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((current) => !current)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div
          className="rs-nav__progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <div
        className={`rs-nav__backdrop${open ? ' is-visible' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </>
  );
}
