import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE, asset } from "../data/site.js";
import Icon from "./Icons.jsx";
import MailLink from "./MailLink.jsx";
import "../styles/header.css";

export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-head">
      <div className="topbar">
        <div className="wrap">
          <span className="tb-left">
            <a href={`tel:${SITE.phoneTel}`}>
              <Icon name="phone" size={15} /> {SITE.phoneDisplay}
            </a>
            <MailLink className="tb-mail">
              <Icon name="mail" size={15} /> {SITE.email}
            </MailLink>
          </span>
          <span className="tb-addr">
            <Icon name="pin" size={15} /> {SITE.addressShort}
          </span>
        </div>
      </div>

      <nav className={`nav${open ? " open" : ""}`}>
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Rocket Footwear home">
            <img src={asset("img/logo.png")} alt="Rocket Footwear" />
          </Link>
          <div className="links">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                {l.label}
              </NavLink>
            ))}
          </div>
          <Link className="btn btn-red nav-cta" to="/contact">
            Enquire Now
          </Link>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <i />
            <i />
            <i />
          </button>
        </div>
      </nav>
    </header>
  );
}