import { useApp } from '../context/AppContext';

export default function QuoteBand() {
  const { t } = useApp();

  return (
    <section className="rs-quote" aria-label={t.quote.aria}>
      <div className="rs-wrap rs-quote__inner">
        <span className="rs-quote__mark" aria-hidden="true">“</span>
        <blockquote>
          <p>{t.quote.text}</p>
          <footer>
            <span>{t.quote.author}</span>
            <span>{t.quote.label}</span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
