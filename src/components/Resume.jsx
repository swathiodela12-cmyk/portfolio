import { Download, ExternalLink } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import { useReveal } from "../hooks/useReveal.js";

export default function Resume() {
  const [ref, visible] = useReveal();

  return (
    <section id="resume" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="resume"
          title="My resume"
          lead="A quick look at my background, skills and projects. Open it in a new tab or download a copy."
        />

        <div ref={ref} className={`resume-card reveal ${visible ? "is-visible" : ""}`}>
          <div className="resume-actions">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} /> Open Full Resume
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="Swathi_Odela_Resume.pdf"
              className="btn btn-outline"
            >
              <Download size={16} /> Download PDF
            </a>
          </div>

          <object
            className="resume-preview"
            data={`${personalInfo.resumeUrl}#view=FitH&toolbar=0`}
            type="application/pdf"
            aria-label="Swathi Odela's resume"
          >
            <p className="resume-fallback">
              Your browser can't preview PDFs here.{" "}
              <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer">
                Open the resume
              </a>{" "}
              instead.
            </p>
          </object>
        </div>
      </div>
    </section>
  );
}