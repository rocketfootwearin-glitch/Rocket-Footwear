import ContactBand from "../components/ContactBand.jsx";
import Icon from "../components/Icons.jsx";
import PageHead from "../components/PageHead.jsx";
import SectionHead from "../components/SectionHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { SITE } from "../data/site.js";

const VALUES = [
  ["shield", "Comfort first", "Soft soles and flat, secure straps designed for all-day wear."],
  ["users", "For the whole family", "Ladies, gents and kids ranges, from plain classics to embossed styles."],
  ["factory", "Made in Rajasthan", "Manufactured at our own unit in Banswara and registered under Udyam."],
  ["layers", "Growing with you", "New printed designs are in production. Retailers and distributors are welcome."],
];

const DETAILS = [
  ["Brand", SITE.brand],
  ["Company", SITE.company],
  ["Products", "Slippers for ladies, gents and kids"],
  ["Address", SITE.addressLines.join(", ")],
  ["Udyam registration", SITE.udyam],
  ["Contact person", SITE.contactPerson],
];

export default function About() {
  usePageMeta(
    "About Us | Rocket Footwear",
    "Rocket Footwear is a new slipper brand by D.S. Enterprise, Thakariya, Banswara, Rajasthan."
  );

  return (
    <>
      <PageHead title="About Us" text="A new name in everyday footwear from Banswara, Rajasthan." />

      <section className="sec">
        <div className="wrap two about-two">
          <div>
            <p className="kicker">Who we are</p>
            <h2>Honest quality, comfortable slippers.</h2>
            <p className="lead">
              Rocket Footwear is made by D.S. Enterprise in Thakariya, Banswara, Rajasthan. We are just getting started,
              with a focused collection and a simple promise: comfortable slippers with honest quality.
            </p>
            <p className="lead">
              Our range covers ladies, gents and kids, including an acupressure series with massage-style soles and an
              embossed series with printed patterns.
            </p>
          </div>
          <div className="panel">
            <h3>Company details</h3>
            <dl className="details">
              {DETAILS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <SectionHead kicker="What we stand for" title="Our values" />
          <div className="vals">
            {VALUES.map(([icon, h, p]) => (
              <div className="val" key={h}>
                <span className="fi">
                  <Icon name={icon} />
                </span>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Interested in working with us?"
        text="We welcome enquiries from retailers, distributors and customers."
      />
    </>
  );
}