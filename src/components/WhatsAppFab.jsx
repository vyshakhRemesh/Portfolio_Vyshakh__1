import React, { useMemo } from "react";

export default function WhatsAppFab(){  
  const link = useMemo(() => {
    const msg = encodeURIComponent("Hi Vyshakh! I saw your portfolio and would like to chat about opportunities.");
    return "https://wa.me/971547445394/?text=" + msg;
  }, []);

  return (
    <a className="wa-fab" href={link} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
        <path fill="currentColor" d="M19.1 17.4c-.3-.2-1.7-.8-2-.9s-.5-.1-.7.2c-.2.3-.8.9-1 .9s-.5 0-1-.2-1.1-.5-1.9-1.2c-.7-.7-1.2-1.6-1.3-1.8-.1-.3 0-.4.1-.6.1-.1.3-.4.4-.6.1-.2.2-.4.2-.6s0-.4 0-.6c0-.2-.7-1.8-1-2.5-.3-.8-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4s-1.1 1-1.1 2.4 1.1 2.8 1.2 3 .2.3.4.7c.5.9 1.2 1.7 1.3 1.8.2.2 2.6 4.1 6.3 5.6s3.7 1 4.4.9 2.2-1 2.5-2 .3-1.8.2-2-.3-.3-.6-.5z"/>
        <path fill="currentColor" d="M26.5 5.5A12.7 12.7 0 0 0 5.5 26.5L3 29l3.6-.9A12.7 12.7 0 1 0 26.5 5.5zM16 26a10 10 0 1 1 10-10 10 10 0 0 1-10 10z"/>
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
