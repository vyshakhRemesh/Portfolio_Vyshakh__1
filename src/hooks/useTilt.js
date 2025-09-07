import { useEffect, useRef } from 'react'

export default function useTilt(maxTilt = 8){
  const ref = useRef(null)
  useEffect(()=>{
    const el = ref.current
    if(!el) return
    const handle = (e)=>{
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const tiltX = (py - .5) * -2 * maxTilt
      const tiltY = (px - .5) *  2 * maxTilt
      el.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0)`
    }
    const leave = ()=>{ el.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)' }
    el.addEventListener('mousemove', handle, { passive:true })
    el.addEventListener('mouseleave', leave)
    return ()=>{
      el.removeEventListener('mousemove', handle)
      el.removeEventListener('mouseleave', leave)
    }
  },[maxTilt])
  return ref
}
