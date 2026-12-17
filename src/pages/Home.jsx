import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactBand from "../components/ContactBand.jsx";
import Icon from "../components/Icons.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductDialog from "../components/ProductDialog.jsx";
import RangeShowcase from "../components/RangeShowcase.jsx";
import SectionHead from "../components/SectionHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { HOME_PRODUCTS, PRODUCTS, productImage } from "../data/products.js";
import { SITE, asset, waLink } from "../data/site.js";
import "../styles/reel.css";

/* counts shown in the text come from the catalogue folders, so they stay correct when you add or remove designs */
const COUNT = PRODUCTS.length;
const COLOUR_COUNT = new Set(PRODUCTS.map((p) => p.colour).filter(Boolean)).size;

const TRAIL = "M-60 470 C220 530 560 430 860 260 S1180 40 1340 -40";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Rocket drawn pointing right (white body, for dark backgrounds). */
function RocketShape({ scale = 1 }) {
  return (
    <g transform={`scale(${scale})`}>
      <path className="flame" d="M-30 0 C-48 -8 -60 -4 -76 0 C-60 4 -48 8 -30 0z" fill="#F59E0B" />
      <path d="M-30 -10 L-44 -22 L-14 -10z M-30 10 L-44 22 L-14 10z" fill="#C8102E" />
      <path d="M-30 -10 H14 C30 -10 42 -4 50 0 C42 4 30 10 14 10 H-30z" fill="#fff" />
      <path d="M28 -7.500 C37 -5 44 -2 50 0 C44 2 37 5 28 7.500 C32 3 32 -3 28 -7.500z" fill="#C8102E" />
      <circle cx="6" cy="0" r="4.500" fill="#0B2A5B" stroke="#C8102E" strokeWidth="2" />
    </g>
  );
}

/* A rocket launches along a red trail, like the swoosh in the logo. Plays once on load (static trail if motion is reduced). */
function HeroTrail() {
  const [still] = useState(reducedMotion);
  const rocket = <RocketShape scale={1.15} />;

  return (
    <svg className={`trail${still ? " still" : ""}`} viewBox="0 0 1200 520" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <path className="t-glow" d={TRAIL} pathLength="1" />
      <path className="t-line" d={TRAIL} pathLength="1" />
      {[[160, 90], [420, 40], [700, 120], [980, 210], [1100, 330], [560, 260]].map(([x, y], i) => (
        <circle key={i} className="star" cx={x} cy={y} r={i % 2 ? 1.6 : 2.4} style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
      {!still && (
        <g>
          <animateMotion
            dur="2.6s"
            begin="0.3s"
            fill="freeze"
            rotate="auto"
            path={TRAIL}
            calcMode="spline"
            keyTimes="0;1"
            keySplines=".4 0 .2 1"
          />
          {rocket}
        </g>
      )}
    </svg>
  );
}

const TICKER = [
  `${COUNT} designs ready to order`,
  "Ladies, gents and kids",
  `${COLOUR_COUNT} colours`,
  "Acupressure massage soles",
  "Embossed printed series",
  "Own unit in Banswara",
  "Udyam registered",
];

/* Tiny rocket used between the highlights */
function TinyRocket() {
  return (
    <svg viewBox="-82 -24 140 48" width="30" height="10" aria-hidden="true">
      <path d="M-30 0 C-48 -8 -60 -4 -78 0 C-60 4 -48 8 -30 0z" fill="#FBBF24" />
      <path d="M-30 -10 L-44 -22 L-14 -10z M-30 10 L-44 22 L-14 10z" fill="#0B2A5B" />
      <path d="M-30 -10 H14 C30 -10 42 -4 50 0 C42 4 30 10 14 10 H-30z" fill="#fff" />
      <path d="M28 -7.500 C37 -5 44 -2 50 0 C44 2 37 5 28 7.500 C32 3 32 -3 28 -7.500z" fill="#0B2A5B" />
    </svg>
  );
}

/* Adds "in" once the element has scrolled into view, so its animations start when people see them. */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/* 12 designs (one per colour first), split into 3 columns for the scrolling photo fallback */
const REEL = (() => {
  const seen = new Set();
  const first = [];
  const rest = [];
  PRODUCTS.forEach((p) => (seen.has(p.colour) ? rest.push(p) : (seen.add(p.colour), first.push(p))));
  const all = [...first, ...rest].slice(0, 12);
  return [all.slice(0, 4), all.slice(4, 8), all.slice(8, 12)];
})();

/* Your video lives at public/video/rocket-footwear-motion.mp4 */
const REEL_VIDEO = "video/rocket-footwear-motion.mp4";

/* Full-width background: the video on every device (laptop, tablet, phone) over a photo reel that shows until the video is ready, with an overlay for readable text */
function ReelBackdrop() {
  const vref = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const v = vref.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <div className="reel-bg" aria-hidden="true">
        <div className="rbg-photos">
          {REEL.map((col, c) => (
            <div className="rbg-col" key={c}>
              {[...col, ...col].map((p, i) => (
                <img key={i} src={asset(productImage(p.code))} alt="" loading="lazy" decoding="async" />
              ))}
            </div>
          ))}
        </div>

        <video
          ref={vref}
          className={ready ? "on" : ""}
          src={asset(REEL_VIDEO)}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
          onError={() => setReady(false)}
        />
        <div className="rbg-shade" />
      </div>

      {ready && (
        <button className="reel-ctl" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? "❚❚" : "▶"}
        </button>
      )}
    </>
  );
}

const PULSE = [
  ["Massage-style soles", "The acupressure range, for ladies and gents"],
  ["Soft, secure straps", "Flat straps made for all-day wear"],
  ["Made in Banswara", "From our own unit in Rajasthan"],
];

const WHY = [
  ["Comfort first", "Soft soles and flat, secure straps designed for all-day wear."],
  ["Wide choice", `${COUNT} designs in ${COLOUR_COUNT} colours, from plain classics to embossed styles.`],
  ["Trade friendly", "Retailers and distributors are welcome. Quote the model code and we respond quickly."],
  ["Made in Rajasthan", "Manufactured at our own unit and registered under Udyam."],
];

export default function Home() {
  usePageMeta(
    "Rocket Footwear | Slippers for ladies, gents and kids",
    `Rocket Footwear by D.S. Enterprise, Banswara, Rajasthan. Comfortable everyday slippers in ${COUNT} designs and ${COLOUR_COUNT} colours for ladies, gents and kids.`
  );
  const [selected, setSelected] = useState(null);
  const [reelRef, reelSeen] = useInView(0.2);

  // which catalogues show here is decided by public/catalogue/home.txt
  const featured = HOME_PRODUCTS;

  return (
    <>
      {/* Hero: rocket trail, headline and quick contact card (no product photo) */}
      <section className="hero">
        <HeroTrail />
        <div className="wrap hero-in">
          <div className="hero-text">
            <p className="hero-kicker">Footwear manufacturer · Banswara, Rajasthan</p>
            <h1>
              Launch comfort into <em>every step.</em>
            </h1>
            <p className="hero-sub">
              Rocket Footwear makes everyday slippers for ladies, gents and kids, with soft soles, clean designs and
              {COLOUR_COUNT} colours to choose from.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-red" to="/collection">
                View collection
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Become a dealer
              </Link>
            </div>
          </div>
          <aside className="hero-card">
            <p className="hc-label">Trade and retail enquiries</p>
            <h3>{SITE.contactPerson}</h3>
            <a className="hc-phone" href={`tel:${SITE.phoneTel}`}>
              <Icon name="phone" size={20} /> {SITE.phoneDisplay}
            </a>
            <p className="hc-note">Share the model code, colours and sizes you need and we will get back to you.</p>
            <div className="hc-act">
              <a className="btn btn-red" href={waLink("Hello, I would like to enquire about Rocket Footwear.")} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a className="btn btn-line" href={`tel:${SITE.phoneTel}`}>
                Call now
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Highlights ticker */}
      <section className="ticker" aria-label="Highlights">
        <div className="ticker-view">
          <div className="ticker-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className={i >= TICKER.length ? "dup" : ""} aria-hidden={i >= TICKER.length}>
                <TinyRocket /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Ranges */}
      <section className="sec sec-sky">
        <div className="wrap">
          <SectionHead kicker="Shop by range" title="Footwear for the whole family" />
          <RangeShowcase onOpen={setSelected} />
        </div>
      </section>

      {/* Featured products */}
      <section className="sec sec-blush">
        <div className="wrap">
          <SectionHead kicker="Popular designs" title="Featured slippers" text="Some of our most popular designs.">
            <Link className="btn btn-line sm" to="/collection">
              View all {PRODUCTS.length} designs
            </Link>
          </SectionHead>
          <div className="grid">
            {featured.map((p) => (
              <ProductCard key={p.code} product={p} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>

      {/* Showreel: the video fills the whole block */}
      <section className={`reel reel--full${reelSeen ? " in" : ""}`} ref={reelRef}>
        <ReelBackdrop />
        <div className="reel-stars" aria-hidden="true" />
        <div className="wrap reel-in">
          <div className="reel-text">
            <p className="kicker">See it in motion</p>
            <h2>
              Crafted in Banswara, <em>made for every day.</em>
            </h2>
            <p className="lead">Watch Rocket Footwear slippers come to life, from our own unit to your everyday walk.</p>
            <ul className="pulse">
              {PULSE.map(([b, t], i) => (
                <li key={b} style={{ "--i": i }}>
                  <span className="pdot" />
                  <div>
                    <b>{b}</b>
                    <small>{t}</small>
                  </div>
                </li>
              ))}
            </ul>
            <div className="reel-act">
              <Link className="btn btn-red" to="/collection">
                Explore the collection
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Talk to us
              </Link>
            </div>
          </div>
        </div>

        <svg className="reel-badge" viewBox="0 0 140 140" aria-hidden="true">
          <defs>
            <path id="circ" d="M70 70 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0" />
          </defs>
          <circle cx="70" cy="70" r="68" fill="#C8102E" />
          <g className="badge-spin">
            <text fontSize="12.5" fontWeight="600" letterSpacing="2.2" fill="#fff">
              <textPath href="#circ">MADE IN BANSWARA • ROCKET FOOTWEAR •</textPath>
            </text>
          </g>
          <g transform="translate(70 70) rotate(-35) scale(.5)">
            <path d="M-30 -10 H14 C30 -10 42 -4 50 0 C42 4 30 10 14 10 H-30z" fill="#fff" />
            <path d="M-30 -10 L-44 -22 L-14 -10z M-30 10 L-44 22 L-14 10z" fill="#0B2A5B" />
            <path d="M28 -7.500 C37 -5 44 -2 50 0 C44 2 37 5 28 7.500 C32 3 32 -3 28 -7.500z" fill="#0B2A5B" />
            <path d="M-30 0 C-48 -8 -60 -4 -78 0 C-60 4 -48 8 -30 0z" fill="#FBBF24" />
          </g>
        </svg>
      </section>

      {/* Why Rocket */}
      <section className="sec">
        <div className="wrap">
          <SectionHead kicker="Why Rocket Footwear" title="Simple, comfortable, well made" />
          <div className="why">
            {WHY.map(([h, p], i) => (
              <div className="why-item" key={h}>
                <span className="wn">0{i + 1}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Looking for a footwear supplier?"
        text="We welcome enquiries from retailers, distributors and customers. Share the model code, colours and sizes you need."
      />

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </>
  );
}