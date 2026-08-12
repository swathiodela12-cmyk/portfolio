import { about } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="about"
          title="A little about me"
        />

        <div ref={ref} className={`about-grid reveal ${visible ? "is-visible" : ""}`}>
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="facts-grid">
            {about.quickFacts.map((fact) => (
              <div className="fact-card" key={fact.label}>
                <div className="fact-label">{fact.label}</div>
                <div className="fact-value">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
