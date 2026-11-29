import { Link } from "react-router-dom";
import { NAV_LINKS } from "./Nav.jsx";
import MailLink from "./MailLink.jsx";
import { SITE, asset } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <span className="foot-logo">
            <img src={asset("img/logo.png")} alt="Rocket Footwear" />
          </span>
          <p>
            Comfortable everyday slippers for ladies, gents and kids. Made by {SITE.company} in Banswara, Rajasthan.
          </p>
        </div>
        <div>
          <h4>Quick links</h4>
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4>Shop by range</h4>
          <Link to="/collection?f=m">Gents</Link>
          <Link to="/collection?f=w">Ladies</Link>
          <Link to="/collection?f=k">Kids</Link>
          <Link to="/collection?f=a">Acupressure</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{SITE.contactPerson}</p>
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          <MailLink />
          <p>{SITE.addressLines.join(", ")}</p>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© 2026 Rocket Footwear, a brand of {SITE.company}. With the grace of Shree Vijwa Mata.</span>
        <span>Udyam Reg. No. {SITE.udyam}</span>
      </div>
    </footer>
  );
}