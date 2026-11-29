import { Link } from "react-router-dom";

/* Compact blue banner at the top of inner pages. */
export default function PageHead({ title, text }) {
  return (
    <section className="phead">
      <div className="wrap">
        <p className="crumb">
          <Link to="/">Home</Link> / <span>{title}</span>
        </p>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}