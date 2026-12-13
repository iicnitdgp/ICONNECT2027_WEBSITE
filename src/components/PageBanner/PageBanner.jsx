import { Link } from "react-router-dom";
import "./PageBanner.css";

export default function PageBanner({ title, subtitle, eyebrow = "I-CoNNECT 2027" }) {
  return (
    <section className="page-banner">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {subtitle && <p className="lede">{subtitle}</p>}
      </div>
    </section>
  );
}
