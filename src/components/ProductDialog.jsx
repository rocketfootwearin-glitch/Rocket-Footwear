import { Fragment, useEffect, useRef, useState } from "react";
import { COLOURS, SIZE_LABELS, productImages } from "../data/products.js";
import { SITE, asset, waLink } from "../data/site.js";
import "../styles/gallery.css";

const lines = (arr) => arr.map((t, i) => <Fragment key={i}>{i > 0 && <br />}{t}</Fragment>);

/* Popup with product details. Opens when `product` is set; calls onClose when dismissed. */
export default function ProductDialog({ product, onClose }) {
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  const photos = product ? productImages(product.code) : [];

  useEffect(() => setIdx(0), [product]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (product && !dlg.open) {
      if (dlg.showModal) dlg.showModal();
      else dlg.setAttribute("open", "");
    }
  }, [product]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      {product && (
        <div className="dm">
          <div className="gal">
            <img className="gal-main" src={asset(photos[idx] || photos[0])} alt={`${product.name} photo ${idx + 1}`} />
            {photos.length > 1 && (
              <>
                <button className="gal-nav prev" aria-label="Previous photo" onClick={() => setIdx((idx - 1 + photos.length) % photos.length)}>
                  ‹
                </button>
                <button className="gal-nav next" aria-label="Next photo" onClick={() => setIdx((idx + 1) % photos.length)}>
                  ›
                </button>
                <div className="gal-thumbs">
                  {photos.map((src, i) => (
                    <button key={src} className={i === idx ? "on" : ""} aria-label={`Photo ${i + 1}`} onClick={() => setIdx(i)}>
                      <img src={asset(src)} alt="" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="di">
            <button className="x" aria-label="Close" onClick={close}>
              ×
            </button>
            <small>Model DS-{product.code}</small>
            <h3>{product.name}</h3>
            <div className="dcol">
              <span className="dot" style={{ background: COLOURS[product.colour] }} />
              {product.colour}
            </div>
            <dl>
              {(product.sizeText || product.sizes.length > 0) && (
                <>
                  <dt>Sizes</dt>
                  <dd>{product.sizeText || lines(product.sizes.map((s) => SIZE_LABELS[s]))}</dd>
                </>
              )}
              {product.pattern && (
                <>
                  <dt>Pattern</dt>
                  <dd>{product.pattern}</dd>
                </>
              )}
              {product.material && (
                <>
                  <dt>Material</dt>
                  <dd>{product.material}</dd>
                </>
              )}
              {product.care && (
                <>
                  <dt>Care</dt>
                  <dd>{product.care}</dd>
                </>
              )}
              {product.series && (
                <>
                  <dt>Series</dt>
                  <dd>{product.series === "a" ? "Acupressure" : "Embossed"}</dd>
                </>
              )}
            </dl>
            {product.description && (
              <p style={{ margin: "0 0 18px", fontSize: ".9rem", lineHeight: 1.65, color: "var(--muted)" }}>{product.description}</p>
            )}
            <div className="row">
              <a
                className="btn btn-red"
                target="_blank"
                rel="noopener noreferrer"
                href={waLink(
                  `Hello, I am interested in DS-${product.code} ${product.name} (${product.colour}). Please share details.`
                )}
              >
                Enquire on WhatsApp
              </a>
              <a className="btn btn-line" href={`tel:${SITE.phoneTel}`}>
                Call us
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}