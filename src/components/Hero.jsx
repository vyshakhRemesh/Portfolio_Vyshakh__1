import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Hero(){
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const mx = ((e.clientX - rect.left) / rect.width) * 100
    const my = ((e.clientY - rect.top) / rect.height) * 100
    document.documentElement.style.setProperty('--mx', mx + '%')
    document.documentElement.style.setProperty('--my', my + '%')
  }
  return (
    <header className="hero hero-with-photo" onMouseMove={onMove}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span className="preline" initial={{opacity:0, y:-6}} animate={{opacity:1,y:0}} transition={{duration:.4}}>
            Available • Abu Dhabi • Immediate Joiner
          </motion.span>
          <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.6}}>
            Vyshakh <span className="accent">R</span>
          </motion.h1>
          <motion.p initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.1}} className="subtitle">
            Frontend Developer — React, Redux Toolkit, TypeScript
          </motion.p>
          <motion.div className="badges" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}}>
            <span className="badge">5+ Projects</span>
            <span className="badge">Redux Toolkit</span>
            <span className="badge">TypeScript</span>
            <span className="badge">Firebase</span>
          </motion.div>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}} className="cta">
            <a className="btn hero" href="#projects">View Projects</a>
            <a className="btn soft" href="/Vyshakh_CV.pdf" download>Download Resume</a>
            <span className="social">
              <a className="icon-btn" href="mailto:vyshakh0015@gmail.com" aria-label="Email"><FaEnvelope /></a>
              <a className="icon-btn" href="https://linkedin.com/in/vyshakhremesh" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a className="icon-btn" href="https://github.com/vyshakhRemesh" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            </span>
          </motion.div>
        </div>

        <motion.div className="hero-photo" initial={{opacity:0, scale:.92}} animate={{opacity:1, scale:1}} transition={{duration:.5, delay:.15}}>
          <div className="avatar-wrap">
            <img src="/assets/headshot_vyshakh.png" alt="Vyshakh R headshot" className="avatar" />
          </div>
        </motion.div>
      </div>
    </header>
  )
}
