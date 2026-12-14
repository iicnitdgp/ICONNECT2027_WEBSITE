import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal/Reveal";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { contact } from "../../data/contact";
import "./ContactInfo.css";

export default function ContactInfo({
  showHeading = true,
  showLink = true
}) {
  return (
    <Reveal
      as="section"
      className="section section--alt contact"
      aria-labelledby={showHeading ? "contact-title" : undefined}
      aria-label={showHeading ? undefined : "Contact information"}
    >
      <div className="container">
        {showHeading && (
          <SectionHeading
            id="contact-title"
            eyebrow="Get in Touch"
            title="Contact Us"
          />
        )}

        <div className="contact__grid">
          <div>
            <h3>Conference Coordinators</h3>

            <ul className="rule-list">
              {contact.coordinators.map((c) => (
                <li key={c.email ?? c.phone}>
                  <strong>{c.name}</strong>
                  {c.department && `, ${c.department}`}
                  <br />

                  {c.email && (
                    <a href={`mailto:${c.email}`}>
                      {c.email}
                    </a>
                  )}

                  {c.email && c.phone && <br />}

                  {c.phone && (
                    <a href={`tel:${c.phone}`}>
                      {c.phone}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>General Enquiries</h3>

            <ul className="rule-list">
              {contact.generalEmails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`}>{e}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Address</h3>

            <address className="contact__address">
              {contact.address.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>

            {showLink && (
              <Link to="/contact" className="text-link">
                Contact page →
              </Link>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}