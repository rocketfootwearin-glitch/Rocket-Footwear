import { Fragment, useEffect, useRef } from "react";
import { COLOURS, SIZE_LABELS, productImage } from "../data/products.js";
import { SITE, asset, waLink } from "../data/site.js";

const lines = (arr) => arr.map((t, i) => <Fragment key={i}>{i > 0 && <br />}{t}</Fragment>);

/* Popup with product details. Opens when `product` is set; calls onClose when dismissed. */
export default function ProductDialog({ product, onClose }) {
  const ref = useRef(null);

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
          <img src={asset(productImage(product.code))} alt={product.name} />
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
              <dt>Sizes</dt>
              <dd>{lines(product.sizes.map((s) => SIZE_LABELS[s]))}</dd>
              <dt>Design</dt>
              <dd>{lines(product.design)}</dd>
              {product.series && (
                <>
                  <dt>Series</dt>
                  <dd>{product.series === "a" ? "Acupressure" : "Embossed"}</dd>
                </>
              )}
            </dl>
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