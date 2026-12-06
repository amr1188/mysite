import { useApp } from '../context/AppContext';
import { site } from '../data/site';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#services', label: t.nav.services },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-name">{t.brand.name}</p>
          <p className="muted">{t.footer.tagline}</p>
          <SocialLinks ariaLabel={t.ui.socialAria} />
        </div>

        <nav className="footer-nav" aria-label={t.footer.navAria}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={site.repo} target="_blank" rel="noopener noreferrer">
            {t.footer.source}
          </a>
        </nav>

        <p className="footer-meta mono">
          <span>© {year}</span>
          <span>{t.footer.updated}</span>
        </p>
      </div>
    </footer>
  );
}
