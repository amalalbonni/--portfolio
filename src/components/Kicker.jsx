export default function Kicker({ index, label }) {
  return (
    <div className="kicker-row">
      <p className="eyebrow">
        <span className="dot" aria-hidden="true" />
        {label}
      </p>
      <p className="kicker-index">{index}</p>
    </div>
  );
}
