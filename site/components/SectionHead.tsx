export function SectionHead({ id, title, eyebrow }: { id: string; title: string; eyebrow: string }) {
  return (
    <div className="sec-head">
      <div className="sec-title">
        <h2 id={id}>{title}</h2>
      </div>
      <p className="eyebrow">{eyebrow}</p>
    </div>
  );
}
