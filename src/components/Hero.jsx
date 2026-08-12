import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { personalInfo } from "../data/portfolioData.js";

function useTypedRoles(roles) {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 55);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1400);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 30);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles]);

  return text;
}

export default function Hero() {
  const typed = useTypedRoles(personalInfo.roles);

  return (
    <section id="top" className="hero">
      <SparklineBackground />

      <div className="hero-inner">
        <div>
          <div className="hero-terminal">
            &gt;&gt;&gt; swathi.roles = "{typed}"<span className="caret" />
          </div>

          <h1>
            Hi, I'm <span className="accent-text">Swathi Odela</span>
          </h1>

          <p className="hero-tagline">{personalInfo.tagline}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a
              className="social-icon"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              className="social-icon"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              className="social-icon"
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="hero-portrait">
          <div className="portrait-frame">
             <img src="/profile.jpg" alt="Swathi Odela" className="profile-image"/>
          </div>
          <span className="portrait-tag">CSE & Data Science </span>
        </div>
      </div>

      <div className="scroll-hint">
        <span className="line" />
        <ArrowDown size={14} />
      </div>
    </section>
  );
}

// Decorative rising sparkline behind the hero — a nod to Swathi's data-science domain.
function SparklineBackground() {
  return (
    <svg
      className="hero-bg-chart"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sparklineFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M -50 520 L 100 480 L 220 540 L 340 400 L 460 460 L 580 320 L 700 380 L 820 220 L 940 280 L 1060 140 L 1250 190"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      >
        <animate
          attributeName="stroke-dasharray"
          from="0, 2000"
          to="2000, 0"
          dur="2.6s"
          fill="freeze"
        />
      </path>

      <path
        d="M -50 520 L 100 480 L 220 540 L 340 400 L 460 460 L 580 320 L 700 380 L 820 220 L 940 280 L 1060 140 L 1250 190 L 1250 700 L -50 700 Z"
        fill="url(#sparklineFade)"
      />

      {/* faint grid dots to suggest a data plot */}
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 110 + 20}
            cy={row * 100 + 20}
            r="1.4"
            fill="var(--border-strong)"
          />
        ))
      )}
    </svg>
  );
}
