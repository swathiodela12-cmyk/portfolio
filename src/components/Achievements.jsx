import { Trophy, Users, Layers } from "lucide-react";
import { achievements } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

const icons = [Trophy, Users, Layers];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="achievements" title="Highlights" />

        <div className="achievements-grid">
          {achievements.map((item, i) => (
            <AchievementCard item={item} Icon={icons[i % icons.length]} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCard({ item, Icon }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`achievement-card reveal ${visible ? "is-visible" : ""}`}>
      <div className="achievement-icon">
        <Icon size={20} />
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
}
