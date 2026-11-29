import { COLOURS, productImage } from "../data/products.js";
import { asset } from "../data/site.js";

const WHO = { m: "Gents", w: "Ladies", k: "Kids" };

export default function ProductCard({ product, onOpen }) {
  return (
    <button className="card" onClick={() => onOpen(product)}>
      <div className="im">
        {product.series && <span className={`tag ${product.series}`}>{product.series === "a" ? "Acupressure" : "Embossed"}</span>}
        <img src={asset(productImage(product.code))} alt={`DS-${product.code} ${product.name}`} loading="lazy" />
      </div>
      <div className="tx">
        <small>DS-{product.code}</small>
        <h3>{product.name}</h3>
        <p>
          <span className="dot" style={{ background: COLOURS[product.colour] }} />
          {product.colour}
        </p>
        <span className="who">{product.sizes.map((s) => WHO[s]).join(" · ")}</span>
      </div>
    </button>
  );
}