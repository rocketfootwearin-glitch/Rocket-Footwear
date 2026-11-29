import { Link } from "react-router-dom";
import { SITE, waLink } from "../data/site.js";

/* Call-to-action strip used at the bottom of Home and About. */
export default function ContactBand({ title, text }) {
  return (
    <section className="band">
      <div className="wrap band-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="band-act">
          <a className="btn btn-red" href={waLink("Hello, I would like to know more about Rocket Footwear.")} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
          <Link className="btn btn-ghost" to="/contact">
            Contact page
          </Link>
          <a className="band-tel" href={`tel:${SITE.phoneTel}`}>
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}