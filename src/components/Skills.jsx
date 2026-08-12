import { skillGroups } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="skills"
          title="What I work with"
          lead="Tools and technologies I use across data science and full-stack development."
        />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillGroup key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroup({ group }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`skill-group reveal ${visible ? "is-visible" : ""}`}>
      <h3>{group.category}</h3>
      {group.skills.map((skill) => (
        <div className="skill-row" key={skill.name}>
          <div className="skill-row-top">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className="skill-bar-track">
            <div
              className="skill-bar-fill"
              style={{ width: visible ? `${skill.level}%` : "0%" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
