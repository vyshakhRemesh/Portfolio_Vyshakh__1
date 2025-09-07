import React, { useEffect, useRef } from 'react'
export default function ScrollProgress(){
  const ref = useRef(null)
  useEffect(()=>{
    const el = ref.current
    const onScroll = ()=>{
      const h = document.documentElement
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight)
      el.style.width = (scrolled * 100) + '%'
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])
  return <div id="progress" ref={ref} />
}
