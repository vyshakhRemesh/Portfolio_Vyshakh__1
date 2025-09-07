import React, { useEffect, useRef } from 'react'
export default function BackgroundFX(){
  const canvasRef = useRef(null)
  useEffect(()=>{
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, raf
    const particles = []
    function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight) }
    window.addEventListener('resize', resize); resize()
    for(let i=0;i<60;i++){
      particles.push({ x:Math.random()*W, y:Math.random()*H, r:1+Math.random()*2, vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4 })
    }
    const step = ()=>{
      ctx.clearRect(0,0,W,H)
      const grad = ctx.createLinearGradient(0,0,W,H)
      grad.addColorStop(0,'rgba(14,165,233,.08)')
      grad.addColorStop(1,'rgba(124,58,237,.08)')
      ctx.fillStyle = grad
      ctx.fillRect(0,0,W,H)
      ctx.fillStyle = 'rgba(255,255,255,.28)'
      particles.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy
        if(p.x<0||p.x>W) p.vx*=-1
        if(p.y<0||p.y>H) p.vy*=-1
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill()
      })
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  },[])
  return <canvas className="bg-canvas" ref={canvasRef} aria-hidden="true" />
}
