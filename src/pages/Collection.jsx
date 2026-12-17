import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductDialog from "../components/ProductDialog.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { COLOURS, FILTERS, PRODUCTS, SIZE_GUIDE } from "../data/products.js";

const COLOUR_COUNT = new Set(PRODUCTS.map((p) => p.colour).filter(Boolean)).size;

export default function Collection() {
  usePageMeta(
    "Collection | Rocket Footwear",
    `Browse ${PRODUCTS.length} slipper designs in ${COLOUR_COUNT} colours for ladies, gents and kids from Rocket Footwear.`
  );

  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState(null);

  const current = FILTERS.find((f) => f.id === params.get("f")) || FILTERS[0];
  const colour = params.get("c") || "all";

  const update = (next) => {
    const merged = { f: current.id, c: colour, ...next };
    const clean = {};
    if (merged.f !== "all") clean.f = merged.f;
    if (merged.c !== "all") clean.c = merged.c;
    setParams(clean, { replace: true });
  };

  const list = PRODUCTS.filter((p) => current.test(p) && (colour === "all" || p.colour === colour));

  return (
    <>
      <PageHead
        title="Collection"
        text={`${PRODUCTS.length} slipper designs in ${COLOUR_COUNT} colours. Choose a design to see colours, sizes and details, and quote the model code when you enquire.`}
      />

      <section className="sec">
        <div className="wrap">
          <div className="toolbar">
            <div className="chips">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  className={`chip${f.id === current.id ? " on" : ""}`}
                  aria-pressed={f.id === current.id}
                  onClick={() => update({ f: f.id })}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <label className="sel">
              Colour
              <select value={colour} onChange={(e) => update({ c: e.target.value })}>
                <option value="all">All colours</option>
                {Object.keys(COLOURS).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="count">
            Showing <b>{list.length}</b> of {PRODUCTS.length} designs
          </p>

          {list.length ? (
            <div className="grid">
              {list.map((p) => (
                <ProductCard key={p.code} product={p} onOpen={setSelected} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h3>No designs match these filters</h3>
              <button className="btn btn-red" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="sec sec-alt tight">
        <div className="wrap two">
          <div className="panel">
            <p className="kicker">Colour range</p>
            <h3>Colours in this collection</h3>
            <div className="swatches">
              {Object.entries(COLOURS).map(([name, hex]) => (
                <button key={name} className="sw" onClick={() => update({ c: name })}>
                  <i style={{ background: hex }} />
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="panel">
            <p className="kicker">Size guide</p>
            <h3>Sizes for everyone</h3>
            <div className="sizes">
              {SIZE_GUIDE.map((g) => (
                <div key={g.label}>
                  <b>{g.label}</b>
                  <div>
                    {g.sizes.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </>
  );
}