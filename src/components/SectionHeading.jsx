import { useReveal } from "../hooks/useReveal.js";

export default function SectionHeading({ eyebrow, title, lead }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
      <span className="eyebrow">// {eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}
