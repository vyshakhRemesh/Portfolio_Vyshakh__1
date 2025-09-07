import React, { useEffect, useState } from 'react'
import Modal from 'react-modal'

const CERTS = {
  hack1: 'https://www.hackerrank.com/certificates/iframe/697b2f4f93ae',
  hack2: 'https://www.hackerrank.com/certificates/iframe/2b6c235f386e',
  hack3: 'https://www.hackerrank.com/certificates/iframe/47644b45337c',
  hack4: 'https://www.hackerrank.com/certificates/iframe/7b9b6cc11a06',
  soft: 'https://drive.google.com/file/d/1kgibJnvWxlPkH0u6hAN3hzubkkg7ydH3/preview',
  cn:   'https://certificate.codingninjas.com/view/a93d91798e62ab79'
}

export default function Certificates(){
  const [open, setOpen] = useState(false)
  const [src, setSrc] = useState('')
  useEffect(()=>{ Modal.setAppElement('#root') }, [])
  useEffect(()=>{
    const onKey = e=>{ if(e.key==='Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[])

  const openCert = (key)=>{ setSrc(CERTS[key]); setOpen(true) }

  return (
    <section id="certificates" className="section">
      <div className="container">
        <h2 className="section-title reveal">Certificates</h2>
        <div className="cert-grid reveal">
          <button className="cert-thumb" onClick={()=>openCert('hack1')}>HackerRank Cert 1</button>
          <button className="cert-thumb" onClick={()=>openCert('hack2')}>HackerRank Cert 2</button>
          <button className="cert-thumb" onClick={()=>openCert('hack3')}>HackerRank Cert 3</button>
          <button className="cert-thumb" onClick={()=>openCert('hack4')}>HackerRank Cert 4</button>
          <button className="cert-thumb" onClick={()=>openCert('soft')}>Hablar Soft Skills</button>
          <button className="cert-thumb" onClick={()=>openCert('cn')}>Coding Ninjas Bootcamp</button>
        </div>
      </div>

      <Modal isOpen={open} onRequestClose={()=>setOpen(false)} className="react-modal" overlayClassName="react-overlay">
        <div className="cert-modal-inner">
          <h3 style={{margin:'0 0 10px'}}>Certificate</h3>
          <div className="cert-frame">
            <iframe src={src} title="Certificate" allowFullScreen />
          </div>
          <div style={{marginTop:10}}>
            <button className="btn" onClick={()=>setOpen(false)}>Close</button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
