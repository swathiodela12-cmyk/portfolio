import { education } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="education" title="Academic background" />

        <div className="timeline">
          {education.map((item) => (
            <EducationItem item={item} key={item.degree} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationItem({ item }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`timeline-item reveal ${visible ? "is-visible" : ""}`}>
      <span className="timeline-dot" />
      <span className="timeline-period">{item.period}</span>
      <h3>{item.degree}</h3>
      <span className="education-cgpa">{item.CGPA}</span>
      <span className="timeline-org">{item.institution}</span>
      <p>{item.description}</p>
    </div>
  );
}
