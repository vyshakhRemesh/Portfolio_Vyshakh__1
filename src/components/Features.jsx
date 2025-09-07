import React from 'react'
export default function Features(){
  return (
    <section id="features" className="section">
      <div className="container">
        <h2 className="section-title reveal">What I Deliver</h2>
        <div className="grid reveal">
          <div className="card"><h3>Fast & Polished</h3><p>Lighthouse-friendly, optimized bundles, smooth UX.</p></div>
          <div className="card"><h3>Modern Stack</h3><p>React, Redux Toolkit, Firebase, Vite.</p></div>
          <div className="card"><h3>Accessible</h3><p>Keyboard-first, ARIA, high-contrast dark mode.</p></div>
          <div className="card"><h3>Reusable UI</h3><p>Composable components, clean state management.</p></div>
        </div>
      </div>
    </section>
  )
}
