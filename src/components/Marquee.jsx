export default function Marquee({ items }) {
  const renderGroup = (duplicate) => (
    <ul className="marquee__group" aria-hidden={duplicate ? 'true' : undefined}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>
          <span>{item}</span>
          <span className="marquee__dot" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" aria-hidden="true" dir="ltr">
      <div className="marquee__track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
