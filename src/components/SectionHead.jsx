export default function SectionHead({ index, label, title, lead, id }) {
  return (
    <header className="section-head">
      <p className="section-index mono">
        <span>{index}</span> {label}
      </p>
      <h2 id={id}>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </header>
  );
}
