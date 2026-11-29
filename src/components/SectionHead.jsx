/* Standard section heading: small red label, title and optional intro line. */
export default function SectionHead({ kicker, title, text, children }) {
  return (
    <div className="shead">
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {children}
    </div>
  );
}