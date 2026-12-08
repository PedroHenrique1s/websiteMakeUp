export function WhatsAppIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path
        strokeLinejoin="round"
        d="M12 3.25a8.75 8.75 0 0 0-7.6 13.08L3.25 20.75l4.53-1.12A8.75 8.75 0 1 0 12 3.25Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.1 8.4c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .6-.3 1.4-1 1.6-.7.3-1.7.3-3.3-.5a8.6 8.6 0 0 1-3.6-3.6c-.8-1.5-.6-2.6-.3-3.1Z"
      />
    </svg>
  )
}
