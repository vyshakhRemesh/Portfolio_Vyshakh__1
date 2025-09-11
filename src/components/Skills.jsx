import React from "react";
import { motion } from "framer-motion";

const GROUPS = [
  {
    id: "frontend",
    title: "Core Frontend",
    accent: "frontend",
    items: ["HTML5", "CSS3 / SCSS", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    id: "react",
    title: "React Ecosystem",
    accent: "react",
    items: ["React", "Redux Toolkit", "React Router", "Vite"],
  },
  {
    id: "data",
    title: "State & Data",
    accent: "data",
    items: ["Firebase (Auth/Firestore/Storage)", "REST APIs"],
  },
  {
    id: "ui",
    title: "UI & Animation",
    accent: "ui",
    items: ["Tailwind / SCSS", "Material UI / Ant Design", "Framer Motion"],
  },
  {
    id: "tools",
    title: "Tools & Deploy",
    accent: "tools",
    items: ["Git & GitHub", "Vercel / Netlify"],
  },
];

const reveal = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.28 },
};

export default function Skills() {
  return (
    <section id="skills" className="section skills groups">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="groups-grid">
          {GROUPS.map((g, i) => (
            <motion.section
              key={g.id}
              className={`group ${g.accent}`}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.05 }}
            >
              <header className="group-head">
                <span className="knot" aria-hidden />
                <h3>{g.title}</h3>
              </header>
              <div className="chips">
                {g.items.map((name) => (
                  <span key={name} className="chip xl">
                    {name}
                  </span>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </section>
  );
}
