import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import { COLOURS, PRODUCTS, SIZE_GUIDE, productImage } from "../data/products.js";
import { asset } from "../data/site.js";
import "../styles/range.css";

const RANGES = [
  { id: "m", label: "Gents", sizeKey: "Men", note: "Everyday slippers for men" },
  { id: "w", label: "Ladies", sizeKey: "Women", note: "Everyday slippers for women" },
  { id: "k", label: "Kids", sizeKey: "Kids", note: "Everyday slippers for children" },
];

const AUTO_MS = 7000; // how long each range stays open on its own
const SLIDE_MS = 2400; // how often the photo inside the open range changes
const MAX_DOTS = 10;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Everything shown here is worked out from your catalogue folders (the For: line in each info.txt). */
const GROUPS = RANGES.map((r) => {
  const list = PRODUCTS.filter((p) => p.sizes.includes(r.id));
  const seen = new Set();
  const varied = [];
  list.forEach((p) => {
    const key = p.colour || p.code;
    if (!seen.has(key)) {
      seen.add(key);
      varied.push(p);
    }
  });
  const slides = [...varied, ...list.filter((p) => !varied.includes(p))].slice(0, 4);
  return {
    ...r,
    list,
    slides,
    colours: [...new Set(list.map((p) => p.colour).filter((c) => c && COLOURS[c]))],
    sizes: SIZE_GUIDE.find((g) => g.label === r.sizeKey)?.sizes || [],
  };
});

/* Counts up from 0 when a range opens */
function CountUp({ to, play }) {
  const [n, setN] = useState(play && !reducedMotion() ? 0 : to);
  useEffect(() => {
    if (!play || reducedMotion()) {
      setN(to);
      return undefined;
    }
    setN(0);
    let raf;
    let start = null;
    const step = (t) => {
      if (start === null) start = t;
      const k = Math.min(1, (t - start) / 800);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, play]);
  return <>{n}</>;
}

/* "Shop by range": three tall panels. The open one grows, shows a slideshow of real designs, sizes, colours and a button.
   It changes by itself every few seconds, and stops while the mouse is over it or it is off screen. */
export default function RangeShowcase({ onOpen }) {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const run = visible && !paused && !reducedMotion();

  useEffect(() => {
    if (!run) return undefined;
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % GROUPS.length);
      setSlide(0);
    }, AUTO_MS);
    return () => clearTimeout(t);
  }, [run, active]);

  useEffect(() => {
    if (!run) return undefined;
    const t = setInterval(() => setSlide((s) => s + 1), SLIDE_MS);
    return () => clearInterval(t);
  }, [run, active]);

  const choose = (i) => {
    if (i === active) return;
    setActive(i);
    setSlide(0);
  };

  const mouseOnly = (fn) => (e) => {
    if (e.pointerType === "mouse") fn();
  };

  return (
    <div
      className="rs"
      ref={root}
      role="group"
      aria-label="Shop by range"
      onPointerEnter={mouseOnly(() => setPaused(true))}
      onPointerLeave={mouseOnly(() => setPaused(false))}
      onFocus={(e) => {
        // only keyboard focus pauses the rotation, a mouse click does not
        if (e.target.matches && e.target.matches(":focus-visible")) setPaused(true);
      }}
      onBlur={() => setPaused(false)}
    >
      <div className="rs-panels">
        {GROUPS.map((g, i) => {
          const on = active === i;
          const cur = on && g.slides.length ? slide % g.slides.length : 0;
          const shownColours = g.colours.slice(0, MAX_DOTS);
          const moreColours = g.colours.length - shownColours.length;
          return (
            <article key={g.id} className={`rs-p${on ? " on" : ""}`}>
              <div className="rs-bg" aria-hidden="true">
                {g.slides.map((p, k) => (
                  <img key={p.code} className={k === cur ? "cur" : ""} src={asset(productImage(p.code))} alt="" loading="lazy" decoding="async" />
                ))}
              </div>
              <div className="rs-shade" aria-hidden="true" />

              <button
                className="rs-tab"
                aria-expanded={on}
                aria-label={`${g.label}, ${g.list.length} designs`}
                onClick={() => choose(i)}
                onFocus={() => choose(i)}
                onPointerEnter={mouseOnly(() => choose(i))}
              />

              <span className="rs-num">0{i + 1}</span>
              <span className="rs-vert">
                {g.label}
                <em>{g.list.length}</em>
              </span>

              {on && run && <i className="rs-bar" key={`bar-${i}`} aria-hidden="true" />}

              <div className="rs-body">
                <p className="rs-count">
                  <b>{on ? <CountUp key={`count-${i}`} to={g.list.length} play={visible} /> : g.list.length}</b>
                  {g.list.length === 1 ? "design" : "designs"}
                </p>
                <h3 className="rs-title">{g.label}</h3>
                <p className="rs-note">{g.note}</p>

                {g.sizes.length > 0 && (
                  <div className="rs-row" aria-label="Sizes">
                    {g.sizes.map((s, k) => (
                      <i key={s} className="rs-chip" style={{ "--i": k }}>
                        {s}
                      </i>
                    ))}
                  </div>
                )}

                {shownColours.length > 0 && (
                  <div className="rs-row rs-dots" aria-label="Colours">
                    {shownColours.map((c, k) => (
                      <i key={c} className="rs-dot" title={c} style={{ "--i": k, background: COLOURS[c] }} />
                    ))}
                    {moreColours > 0 && <span className="rs-more">+{moreColours}</span>}
                  </div>
                )}

                {g.slides.length > 0 && (
                  <div className="rs-thumbs">
                    {g.slides.map((p, k) => (
                      <button
                        key={p.code}
                        className={`rs-th${k === cur ? " cur" : ""}`}
                        onClick={() => onOpen(p)}
                        aria-label={`View DS-${p.code} ${p.name}`}
                      >
                        <img src={asset(productImage(p.code))} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}

                {g.list.length > 0 ? (
                  <Link className="btn btn-red" to={`/collection?f=${g.id}`}>
                    Browse {g.label.toLowerCase()} collection <Icon name="arrow" size={18} />
                  </Link>
                ) : (
                  <p className="rs-note">New designs coming soon.</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="rs-hint">Hover or tap a range to explore it</p>
    </div>
  );
}