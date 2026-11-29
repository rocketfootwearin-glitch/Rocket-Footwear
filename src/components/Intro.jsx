import { useEffect, useRef, useState } from "react";
import { asset } from "../data/site.js";

/* Opening screen: white page, small rockets fly across, logo appears, then the site slides open.
   Plays on every full page load (not on in-site navigation). Click anywhere to skip. */

/* Speed control: 1 = original speed, 1.5 = 50% slower, 2 = twice as slow. Change only this number. */
const SLOW = 1.5;

const ROCKETS = [
  { top: 82, delay: 0.0, dur: 1.7, size: 1 },
  { top: 64, delay: 0.18, dur: 1.6, size: 0.8 },
  { top: 94, delay: 0.36, dur: 1.8, size: 0.9 },
  { top: 50, delay: 0.55, dur: 1.6, size: 0.7 },
  { top: 72, delay: 0.75, dur: 1.5, size: 1.1 },
  { top: 88, delay: 0.95, dur: 1.5, size: 0.75 },
];

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Rocket() {
  return (
    <svg viewBox="-82 -24 140 48" width="64" height="22" aria-hidden="true">
      <path d="M-30 0 C-48 -8 -60 -4 -78 0 C-60 4 -48 8 -30 0z" fill="#F59E0B" />
      <path d="M-30 -10 L-44 -22 L-14 -10z M-30 10 L-44 22 L-14 10z" fill="#C8102E" />
      <path d="M-30 -10 H14 C30 -10 42 -4 50 0 C42 4 30 10 14 10 H-30z" fill="#0B2A5B" />
      <path d="M28 -7.500 C37 -5 44 -2 50 0 C44 2 37 5 28 7.500 C32 3 32 -3 28 -7.500z" fill="#C8102E" />
      <circle cx="6" cy="0" r="4.500" fill="#fff" stroke="#C8102E" strokeWidth="2" />
    </svg>
  );
}

export default function Intro({ onReveal }) {
  const [reduce] = useState(reducedMotion);
  const [leave, setLeave] = useState(false);
  const [gone, setGone] = useState(false);
  const done = useRef(false);

  const reveal = () => {
    if (done.current) return;
    done.current = true;
    setLeave(true); // overlay slides up
    onReveal(); // site mounts underneath, so its own animations start now
    setTimeout(() => setGone(true), 850);
  };

  useEffect(() => {
    const t = setTimeout(reveal, reduce ? 900 : 3100 * SLOW);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (gone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [gone]);

  if (gone) return null;

  return (
    <div
      className={`intro${leave ? " leave" : ""}${reduce ? " reduce" : ""}`}
      style={{ "--logo-delay": `${1.5 * SLOW}s`, "--bar-delay": `${1.9 * SLOW}s`, "--bar-dur": `${1.2 * SLOW}s` }}
      onClick={reveal}
      role="presentation"
    >
      {ROCKETS.map((r, i) => (
        <div
          key={i}
          className="intro-rk"
          style={{ top: `${r.top}vh`, "--d": `${r.dur * SLOW}s`, "--dl": `${r.delay * SLOW}s`, scale: r.size }}
        >
          <span className="streak" />
          <Rocket />
        </div>
      ))}

      <div className="intro-logo">
        <img src={asset("img/logo.png")} alt="Rocket Footwear" />
        <span className="intro-bar">
          <i />
        </span>
      </div>
    </div>
  );
}