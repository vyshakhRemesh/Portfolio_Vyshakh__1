import React, { useState } from "react";
import { motion } from "framer-motion";
import Modal from "react-modal";
import useTilt from "../hooks/useTilt";

// Ensure modals know the app root (Vite root element)
try {
  Modal.setAppElement("#root");
} catch {}

const projectsData = [
  {
    key: "memory",
    title: "Memory Game Arcade",
    description:
      "Classic & Timed modes with dynamic grids, move counter, polished animations, responsive UI.",
    tech: ["React", "Vite", "Tailwind"],
    live: "https://vyshakhremesh.github.io/memory-game-react/",
    code: "https://github.com/vyshakhRemesh/memory-game-react",
    // If using Vite /public folder, use: "/assets/MemoryGame.png"
    image: "assets/MemoryGame.png",
    caseStudy: [
      "Two modes (Classic/Timed) with grid sizes scaling difficulty (mobile to desktop).",
      "Render-scope optimizations; memoized tiles and derived state to avoid needless reflows.",
      "Responsive layout with accessible focus states and reduced-motion friendly transitions.",
      "Game loop tracks moves, time, and matches; instant restart and dashboard flow.",
      "Tailwind utility classes for clean, consistent styling and quick theme tweaks.",
      "Lightweight state model for predictable behavior and easy feature additions.",
      "Deployed as a static SPA (GitHub Pages) with hashed assets for browser caching.",
      "Recorded walkthrough video to showcase gameplay UX and design decisions.",
    ],
    videoId: "OpSpOpb8MQg",
  },
  {
    key: "kanban",
    title: "Kanban Task Management",
    description:
      "Trello-style board with drag-and-drop, due badges, WIP limits, checklists, and attachments.",
    tech: ["React", "Redux Toolkit", "TypeScript", "dnd-kit", "SCSS"],
    live: "https://kanban-task-management-app-xr99.vercel.app/",
    code: "https://github.com/vyshakhRemesh/kanban-task-management",
    // If using Vite /public folder, use: "/assets/KanbanTaskManager.png"
    image: "assets/KanbanTaskManager.png",
    caseStudy: [
      "Purpose-built Kanban for personal job tracking and small teams; fast, offline-friendly SPA.",
      "Drag & drop via dnd-kit with smooth reordering and cross-column moves.",
      "Normalized Redux Toolkit state (boards/columns/cards) with strong TypeScript types.",
      "Selectors scoped per column to minimize re-renders on drag operations.",
      "Inline edit for titles/descriptions; keyboard-accessible details modal with ARIA.",
      "Due-date quick actions (Today/+3d/+7d/Clear) with color-coded status badges.",
      "WIP limits per column with non-blocking toast warning (soft limit).",
      "Checklists with item add/toggle/edit; attachments with lightweight preview hooks.",
      "LocalStorage persistence (versioned, throttled writes) — seamless resume after reload.",
      "Vite + Vercel deployment with SPA rewrites; fast cold starts and cache-friendly assets.",
    ],
    videoId: "EYePpKLWtWM",
  },
];

export default function Projects() {
  const [openVideo, setOpenVideo] = useState(false);
  const [videoProject, setVideoProject] = useState(null);

  const [openCase, setOpenCase] = useState(false);
  const [caseProject, setCaseProject] = useState(null);

  const openVideoModal = (p) => {
    setVideoProject(p);
    setOpenVideo(true);
  };
  const closeVideoModal = () => {
    setOpenVideo(false);
    setVideoProject(null);
  };

  const openCaseModal = (p) => {
    setCaseProject(p);
    setOpenCase(true);
  };
  const closeCaseModal = () => {
    setOpenCase(false);
    setCaseProject(null);
  };

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid premium">
          {projectsData.map((p, i) => {
            const tiltRef = useTilt(10);
            return (
              <motion.article
                key={p.key}
                ref={tiltRef}
                className="project-card premium tilt"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <div className="card-media">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="project-img"
                    loading="lazy"
                  />
                  <div className="media-gradient" />
                </div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p className="desc">{p.description}</p>
                  <div className="tags">
                    {p.tech.map((t, idx) => (
                      <span className="chip" key={idx}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="actions">
                    {p.live && (
                      <a
                        className="btn small"
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live
                      </a>
                    )}
                    {p.code && (
                      <a
                        className="btn small outline"
                        href={p.code}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Code
                      </a>
                    )}
                    <button
                      className="btn small soft"
                      onClick={() => openCaseModal(p)}
                    >
                      Case Study
                    </button>
                    {p.videoId && (
                      <button
                        className="btn small"
                        onClick={() => openVideoModal(p)}
                      >
                        Video Demo
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Video Demo Modal — centered and responsive */}
      <Modal
        isOpen={openVideo}
        onRequestClose={closeVideoModal}
        overlayClassName="react-overlay"
        className="react-modal"
        bodyOpenClassName="modal-open"
        ariaHideApp={false}
        contentLabel="Video Demo"
      >
        {videoProject && (
          <div className="cert-modal-inner video-modal">
            <h3 style={{ marginTop: 0 }}>{videoProject.title} — Video Demo</h3>
            <div className="video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${videoProject.videoId}?rel=0&modestbranding=1`}
                title={`${videoProject.title} demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div
              className="actions"
              style={{
                marginTop: 12,
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              {videoProject.live && (
                <a
                  className="btn"
                  href={videoProject.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                </a>
              )}
              {videoProject.code && (
                <a
                  className="btn outline"
                  href={videoProject.code}
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
              )}
              <button className="btn soft" onClick={closeVideoModal}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Case Study Modal — bullets from array, centered */}
      <Modal
        isOpen={openCase}
        onRequestClose={closeCaseModal}
        overlayClassName="react-overlay"
        className="react-modal"
        bodyOpenClassName="modal-open"
        ariaHideApp={false}
        contentLabel="Case Study"
      >
        {caseProject && (
          <div className="cert-modal-inner">
            <h3 style={{ marginTop: 0 }}>{caseProject.title} — Case Study</h3>
            <img
              src={caseProject.image}
              alt={caseProject.title}
              className="modal-image"
            />
            <div style={{ marginTop: 12 }}>
              {Array.isArray(caseProject.caseStudy) ? (
                <ul className="case-list">
                  {caseProject.caseStudy.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>{caseProject.caseStudy}</p>
              )}
            </div>
            <div
              className="actions"
              style={{
                marginTop: 12,
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              {caseProject.live && (
                <a
                  className="btn"
                  href={caseProject.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                </a>
              )}
              {caseProject.code && (
                <a
                  className="btn outline"
                  href={caseProject.code}
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
              )}
              <button className="btn soft" onClick={closeCaseModal}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
