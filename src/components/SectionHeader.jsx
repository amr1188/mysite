import Reveal from './Reveal';

export default function SectionHeader({ index, label, title, lead, id }) {
  return (
    <Reveal as="header" className="rs-section-head">
      <span className="rs-section-head__index" aria-hidden="true">{index}</span>
      <div className="rs-section-head__body">
        <p className="rs-kicker">{label}</p>
        <h2 id={id}>{title}</h2>
        {lead ? <p className="rs-section-head__lead">{lead}</p> : null}
      </div>
    </Reveal>
  );
}
