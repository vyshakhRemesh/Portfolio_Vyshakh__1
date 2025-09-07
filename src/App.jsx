import React, { useState, useEffect } from 'react'
import SEO from './components/SEO'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Features from './components/Features'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackgroundFX from './components/BackgroundFX'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import WhatsAppFab from './components/WhatsAppFab'

export default function App(){
  const [openNav, setOpenNav] = useState(false)
  const [active, setActive] = useState('about')
  const [theme, setTheme] = useState(()=> localStorage.getItem('theme') || 'light')

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  },[theme])

  const handleNavClick = (id) => {
  setActive(id); // immediate feedback for underline
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

  useEffect(()=>{
    const io = new IntersectionObserver((ents)=>{
      ents.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('reveal-show') })
    }, {threshold:.14})
    document.querySelectorAll('.reveal').forEach(el=> io.observe(el))
    return ()=> io.disconnect()
  },[])

  /* scroll spy */
  useEffect(()=>{
    const ids = ['about','skills','features','projects','certificates','experience','contact']
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ setActive(e.target.id) } })
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0.05 })
    ids.forEach(id=>{ const el=document.getElementById(id); if(el) obs.observe(el) })
    return ()=> obs.disconnect()
  },[])

  return (
    <div className="site">
      <SEO />
      <ScrollProgress />
      <BackgroundFX />

      <nav className="topbar">
        <div className="container navbar-min">
          <div className="nav-left">
            <div className="brand">Vyshakh <span className="accent">R</span></div>
          </div>
          <div className="nav-center">
            {['about','skills','features','projects','certificates','experience','contact'].map(s=>{
              const label = s.charAt(0).toUpperCase()+s.slice(1);
              const isActive = active===s;
              return <a key={s} onClick={()=>handleNavClick(s)} href={'#'+s} className={`nav-link ${isActive?'active':''}`}>{label}</a>
            })}
          </div>
          <div className="nav-right">
            <a className="btn small outline" href="/Vyshakh_CV.pdf" download>Resume</a>
            <button className="icon-btn" onClick={()=>setTheme(t=>t==='light'?'dark':'light')} aria-label="Toggle theme">🌓</button>
          </div>
        </div>
      </nav>

      <Hero />

      <main>
        <About />
        <Skills />
        <Features />
        <Projects />
        <Certificates />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFab />
      <BackToTop />
    </div>
  )
}