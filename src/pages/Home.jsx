import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactBand from "../components/ContactBand.jsx";
import Icon from "../components/Icons.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductDialog from "../components/ProductDialog.jsx";
import SectionHead from "../components/SectionHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { COLOURS, PRODUCTS, SIZE_GUIDE, productImage } from "../data/products.js";
import { SITE, asset, waLink } from "../data/site.js";
import "../styles/reel.css";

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
  "20 designs ready to order",
  "Ladies, gents and kids",
  "11 colours",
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

const RANGES = [
  { f: "m", label: "Gents", sizeKey: "Men", note: "Everyday slippers for men" },
  { f: "w", label: "Ladies", sizeKey: "Women", note: "Everyday slippers for women" },
  { f: "k", label: "Kids", sizeKey: "Kids", note: "Everyday slippers for children" },
];

/* Range explorer: pick Gents, Ladies or Kids on the left and the panel on the right shows its sizes, colours and real designs. */
function RangeExplorer({ onOpen }) {
  const [active, setActive] = useState("m");
  const r = RANGES.find((x) => x.f === active);

  const inRange = (id) => PRODUCTS.filter((p) => p.sizes.includes(id));
  const list = inRange(active);
  const colours = [...new Set(list.map((p) => p.colour))];
  const sizes = SIZE_GUIDE.find((g) => g.label === r.sizeKey)?.sizes || [];

  // three designs in different colours to show as a fan of photos (a different start point for each range)
  const order =
    active === "w" ? [...list].reverse() : active === "k" ? [...list.slice(Math.floor(list.length / 2)), ...list] : list;
  const photos = [];
  const seen = new Set();
  for (const p of order) {
    if (!seen.has(p.colour)) {
      seen.add(p.colour);
      photos.push(p);
    }
    if (photos.length === 3) break;
  }

  return (
    <div className="rx">
      <div>
        <div className="rx-tabs" role="tablist" aria-label="Choose a range">
          {RANGES.map((x, i) => (
            <button
              key={x.f}
              role="tab"
              aria-selected={active === x.f}
              className={`rx-tab${active === x.f ? " on" : ""}`}
              onMouseEnter={() => setActive(x.f)}
              onFocus={() => setActive(x.f)}
              onClick={() => setActive(x.f)}
            >
              <span className="n">0{i + 1}</span>
              <span className="t">{x.label}</span>
              <span className="c">{inRange(x.f).length} designs</span>
            </button>
          ))}
        </div>
        <p className="rx-hint">Hover or tap a range to preview it</p>
      </div>

      <div className="rx-panel" key={active} role="tabpanel">
        <div className="rx-info">
          <h3>{r.note}</h3>
          <p className="rx-lab">Sizes</p>
          <div className="rx-chips">
            {sizes.map((n) => (
              <i key={n}>{n}</i>
            ))}
          </div>
          <p className="rx-lab">{colours.length} colours</p>
          <div className="rx-dots">
            {colours.map((c) => (
              <i key={c} title={c} style={{ background: COLOURS[c] }} />
            ))}
          </div>
          <Link className="btn btn-red" to={`/collection?f=${active}`}>
            Browse {r.label.toLowerCase()} collection <Icon name="arrow" size={18} />
          </Link>
        </div>

        <div className="rx-fan">
          {photos.map((p, i) => (
            <button key={p.code} className="fan" style={{ "--i": i }} onClick={() => onOpen(p)} aria-label={`View DS-${p.code} ${p.name}`}>
              <img src={asset(productImage(p.code))} alt={`DS-${p.code} ${p.name}`} loading="lazy" />
              <span>DS-{p.code}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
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

/* Phones, data-saver mode and "reduce motion" show the photo reel instead of loading the video. */
const useLiteMode = () => {
  const [lite] = useState(() => {
    if (typeof window === "undefined") return false;
    const small = window.matchMedia("(max-width: 700px)").matches;
    const saver = navigator.connection?.saveData === true;
    return small || saver || reducedMotion();
  });
  return lite;
};

/* Full-width background: video (when allowed) over a photo reel, with a dark overlay for readable text */
function ReelBackdrop() {
  const vref = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const lite = useLiteMode();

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

        {!lite && (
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
        )}
        <div className="rbg-shade" />
      </div>

      {ready && !lite && (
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
  ["Wide choice", "20 designs in 11 colours, from plain classics to embossed styles."],
  ["Trade friendly", "Retailers and distributors are welcome. Quote the model code and we respond quickly."],
  ["Made in Rajasthan", "Manufactured at our own unit and registered under Udyam."],
];

const FEATURED = ["004", "001", "012", "007", "009", "010", "021", "016"];

export default function Home() {
  usePageMeta(
    "Rocket Footwear | Slippers for ladies, gents and kids",
    "Rocket Footwear by D.S. Enterprise, Banswara, Rajasthan. Comfortable everyday slippers in 20 designs and 11 colours for ladies, gents and kids."
  );
  const [selected, setSelected] = useState(null);
  const [reelRef, reelSeen] = useInView(0.2);

  // embossed series first, then favourites, 8 cards in total
  const featured = [
    ...PRODUCTS.filter((p) => p.series === "e"),
    ...FEATURED.map((c) => PRODUCTS.find((p) => p.code === c)).filter(Boolean),
  ]
    .filter((p, i, arr) => arr.findIndex((q) => q.code === p.code) === i)
    .slice(0, 8);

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
              11 colours to choose from.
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
          <RangeExplorer onOpen={setSelected} />
        </div>
      </section>

      {/* Featured products */}
      <section className="sec sec-blush">
        <div className="wrap">
          <SectionHead kicker="Popular designs" title="Featured slippers" text="The embossed series first, plus a favourite from the collection.">
            <Link className="btn btn-line sm" to="/collection">
              View all 20 designs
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