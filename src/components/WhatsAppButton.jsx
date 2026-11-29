import { waLink } from "../data/site.js";

export default function WhatsAppButton() {
  return (
    <a className="wa" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8 18.8z" />
        <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .7c-.8-.4-1.600-1.200-2-2l.7-1-1-2z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}