import { Mail, Github, Linkedin } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

export default function Contact() {
  const [ref, visible] = useReveal();

  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="contact" title="Let's connect" />

        <div ref={ref} className={`contact-card reveal ${visible ? "is-visible" : ""}`}>
          <div>
            <h2>Have a project or role in mind?</h2>
            <p>
              I'm always open to internships, collaborations, and conversations
              about data science or full-stack development. Reach out below.
            </p>
          </div>

          <div className="contact-links">
            <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
              <Mail size={16} /> Email Me
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-outline">
              <Github size={16} /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
