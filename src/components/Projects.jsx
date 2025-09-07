import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from 'react-modal'
import useTilt from '../hooks/useTilt'

const projectsData = [
  {
    title: 'Cloud File Management System',
    description: 'Real-time file & folder operations with Firebase and Redux Toolkit.',
    tech: ['React', 'Redux Toolkit', 'Firebase'],
    live: '#',
    code: 'https://github.com/vyshakhRemesh/file-management-system-react-firebase',
    image: 'https://via.placeholder.com/960x540?text=File+Manager',
    caseStudy: 'Built real-time CRUD with Firestore, breadcrumb navigation, and virtualized lists. Optimized for performance and accessibility.'
  },
  {
    title: 'Memory Game Arcade',
    description: 'Classic memory game with multiple modes and performance-optimized UI.',
    tech: ['React', 'Vite'],
    live: 'https://vyshakhremesh.github.io/memory-game-react/',
    code: 'https://github.com/vyshakhRemesh/memory-game-react',
    image: 'https://via.placeholder.com/960x540?text=Memory+Game',
    caseStudy: 'Responsive, smooth animations, and render-scope optimizations for a delightful UX.'
  },
  {
    title: 'Kanban Task Manager',
    description: 'Trello-style board with drag-and-drop, due badges, checklists, WIP limits.',
    tech: ['React', 'Redux Toolkit', 'dnd-kit', 'TypeScript'],
    live: 'https://kanban-task-management-app-xr99.vercel.app/',
    code: 'https://github.com/yourrepo/kanban', // replace if needed
    image: 'https://via.placeholder.com/960x540?text=Kanban+Task+Manager',
    caseStudy: 'Normalized Redux state, localStorage persistence, accessibility, and responsive UI.'
  }
]

Modal.setAppElement('#root')

export default function Projects(){
  const [open, setOpen] = useState(false)
  const [project, setProject] = useState(null)

  const openModal = (p)=>{ setProject(p); setOpen(true) }
  const closeModal = ()=> setOpen(false)

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid premium">
          {projectsData.map((p, i)=>{
            const tiltRef = useTilt(10)
            return (
              <motion.article
                key={i}
                ref={tiltRef}
                className="project-card premium tilt"
                initial={{opacity:0, y:24}}
                whileInView={{opacity:1, y:0}}
                viewport={{ once: true, amount: .25 }}
                transition={{duration:.45, delay: i*.06}}
              >
                <div className="card-media">
                  <img src={p.image} alt={p.title} className="project-img" loading="lazy" />
                  <div className="media-gradient" />
                </div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p className="desc">{p.description}</p>
                  <div className="tags">
                    {p.tech.map((t,idx)=>(<span className="chip" key={idx}>{t}</span>))}
                  </div>
                  <div className="actions">
                    {p.live && <a className="btn small" href={p.live} target="_blank" rel="noreferrer">Live</a>}
                    {p.code && <a className="btn small outline" href={p.code} target="_blank" rel="noreferrer">Code</a>}
                    <button className="btn small soft" onClick={()=>openModal(p)}>Case Study</button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      <Modal
        isOpen={open}
        onRequestClose={closeModal}
        contentLabel="Case Study"
        className="modal slide-up lg"
        overlayClassName="overlay blurred"
        ariaHideApp={false}
      >
        {project && (
          <div className="modal-content">
            <h2>{project.title}</h2>
            <img src={project.image} alt={project.title} className="modal-image" />
            <p style={{marginTop:12}}>{project.caseStudy}</p>
            <div className="actions" style={{marginTop:12}}>
              {project.live && <a className="btn" href={project.live} target="_blank" rel="noreferrer">Live</a>}
              {project.code && <a className="btn outline" href={project.code} target="_blank" rel="noreferrer">Code</a>}
              <button className="btn soft" onClick={closeModal}>Close</button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
