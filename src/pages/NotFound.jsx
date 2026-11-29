import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta("Page not found | Rocket Footwear");
  return (
    <>
      <PageHead title="Page not found" text="The link may be old or mistyped." />
      <section className="sec">
        <div className="wrap">
          <Link className="btn btn-red" to="/">
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}