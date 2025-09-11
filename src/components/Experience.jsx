import React from "react";
import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    company: "Independent / Freelance",
    role: "React Developer",
    location: "Remote / UAE",
    period: "2023 – Present",
    highlights: [
      "Delivered freelance projects including 2+ UAE company websites and custom apps.",
      "Built and deployed React apps (Kanban, Memory Game).",
      "Focused on performance, accessibility, and scalability.",
    ],
    tech: ["React", "Redux Toolkit", "Firebase", "SCSS", "TypeScript", "Vite"],
  },
  {
    company: "Vanilla Networks",
    role: "Software Engineer",
    location: "Kerala, India",
    period: "May 2023 – Oct 2023",
    highlights: [
      "Delivered 2+ client-facing React apps; improved performance by ~15% (lazy loading, memoization, code-splitting).",
      "Integrated REST APIs with reusable hooks/components; reduced duplicate logic by ~50%.",
      "Built accessible forms and UI flows aligned with WCAG.",
    ],
    tech: ["React", "Redux", "REST APIs", "Accessibility", "Performance"],
  },
  {
    company: "Dexlock",
    role: "Software Engineer",
    location: "Kerala, India",
    period: "Sep 2021 – Dec 2022",
    highlights: [
      "Contributed to 3+ React frontends using Redux, MUI, AntD; improved task efficiency by ~10%.",
      "Delivered responsive layouts and state refactors; reduced re-renders and network load.",
      "Participated in Agile sprints, documented UI patterns, and supported onboarding.",
    ],
    tech: ["React", "Redux", "Material-UI", "Ant Design", "Agile"],
  },
];

const TRAININGS = [
  {
    program: "Full-Stack Web Development Bootcamp",
    provider: "Coding Ninjas",
    period: "Completed 2024",
    highlights: [
      "Full-stack curriculum: React, Node.js, MongoDB, Express",
      "Deployment-ready projects and scalable frontend architecture",
    ],
  },
  {
    program: "Piscine (Immersive Coding Bootcamp)",
    provider: "42 Abu Dhabi",
    period: "2025",
    highlights: [
      "Peer-learning intensive with focus on algorithms and collaboration",

      "One of the most selective and rigorous peer-learning programs worldwide (C/Unix, algorithms, intensive project sprints).",
    ],
  },
];

const itemAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.38 },
};

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <ol className="timeline pro">
          {EXPERIENCE.map((job, i) => (
            <motion.li key={i} className="t-item" {...itemAnim}>
              <div className="t-dot" aria-hidden />
              <div className="t-line" aria-hidden />
              <div className="t-side">
                <div className="t-period">{job.period}</div>
              </div>
              <div className="t-card">
                <div className="t-header">
                  <h3 className="t-role">{job.role}</h3>
                  <div className="t-meta">
                    <span className="t-company">{job.company}</span>
                    {job.location && <span className="t-dotsep">•</span>}
                    {job.location && (
                      <span className="t-location">{job.location}</span>
                    )}
                  </div>
                </div>
                <ul className="t-highlights">
                  {job.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
                <div className="t-tech">
                  {job.tech.map((t, idx) => (
                    <span key={idx} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>

        <h2 className="section-title" style={{ marginTop: "42px" }}>
          Trainings
        </h2>
        <ol className="timeline pro alt">
          {TRAININGS.map((c, i) => (
            <motion.li key={i} className="t-item training" {...itemAnim}>
              <div className="t-dot hollow" aria-hidden />
              <div className="t-line" aria-hidden />
              <div className="t-side">
                <div className="t-period">{c.period}</div>
              </div>
              <div className="t-card">
                <h3 className="t-role">{c.program}</h3>
                <div className="t-meta">
                  <span className="t-company">{c.provider}</span>
                </div>
                <ul className="t-highlights">
                  {c.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
