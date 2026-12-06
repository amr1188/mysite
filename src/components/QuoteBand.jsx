import { useApp } from '../context/AppContext';

export default function QuoteBand() {
  const { t } = useApp();

  return (
    <section className="quote-band" aria-label={t.quote.aria}>
      <div className="wrap quote-grid">
        <p className="quote-mark mono" aria-hidden="true">“</p>
        <blockquote>
          <p>{t.quote.text}</p>
          <footer>
            <span>{t.quote.author}</span> <span className="muted">{t.quote.label}</span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
