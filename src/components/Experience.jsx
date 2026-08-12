import { experience } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="experience"
          title="Where I've worked & volunteered"
        />

        <div className="timeline">
          {experience.map((item) => (
            <TimelineItem item={item} key={item.role + item.org} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`timeline-item reveal ${visible ? "is-visible" : ""}`}>
      <span className="timeline-dot" />
      <span className="timeline-period">{item.period}</span>
      <h3>{item.role}</h3>
      <span className="timeline-org">{item.org}</span>
      <p>{item.description}</p>
    </div>
  );
}
