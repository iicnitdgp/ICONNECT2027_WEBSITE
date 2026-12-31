
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "../../data/navigation";
import { conference } from "../../data/conference";
import { sponsors } from "../../data/sponsors";
import "./Navbar.css";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const navRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onPointer = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkClass = ({ isActive }) =>
    `nav__link${isActive ? " is-active" : ""}`;

  return (
    <header className="nav" ref={navRef}>
      <div className="container nav__inner">

        <Link to="/" className="nav__brand">
          <img
            src={sponsors.organizer.logo}
            alt="NIT Durgapur logo"
            className="nav__brand-logo"
          />

          <span className="nav__brand-text">
            {conference.shortName}
          </span>
        </Link>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMobileOpen((o) => !o);
            setOpenMenu(null);
          }}
        >
          <span
            className="nav__toggle-bars"
            aria-hidden="true"
          />

          <span className="visually-hidden">
            {mobileOpen ? "Close menu" : "Open menu"}
          </span>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`nav__panel${mobileOpen ? " is-open" : ""}`}
        >
          <ul className="nav__list">

            {/* Home */}
            <li>
              <NavLink to="/" end className={linkClass}>
                Home
              </NavLink>
            </li>

            {/* Conference */}
            <li
              className={`nav__item${openMenu === "Conference" ? " is-open" : ""}`}
            >
              <button
                type="button"
                className={`nav__link nav__link--button${
                  ["/about", "/committees", "/importantdates"].includes(pathname)
                    ? " is-active"
                    : ""
                }`}
                aria-expanded={openMenu === "Conference"}
                onClick={() =>
                  setOpenMenu(
                    openMenu === "Conference" ? null : "Conference"
                  )
                }
              >
                Conference
                <span className="nav__caret" aria-hidden="true" />
              </button>

              <ul className="nav__dropdown">
                <li><NavLink to="/about" className="nav__sublink">About</NavLink></li>
                <li><NavLink to="/committees" className="nav__sublink">Committees</NavLink></li>
                <li><NavLink to="/importantdates" className="nav__sublink">Important Dates</NavLink></li>
              </ul>
            </li>

            {/* Authors */}
            <li
              className={`nav__item${openMenu === "Authors" ? " is-open" : ""}`}
            >
              <button
                type="button"
                className={`nav__link nav__link--button${
                  ["/callforpapers", "/authorguidelines", "/proceedings"].includes(pathname)
                    ? " is-active"
                    : ""
                }`}
                aria-expanded={openMenu === "Authors"}
                onClick={() =>
                  setOpenMenu(
                    openMenu === "Authors" ? null : "Authors"
                  )
                }
              >
                Authors
                <span className="nav__caret" aria-hidden="true" />
              </button>

              <ul className="nav__dropdown">
                <li><NavLink to="/callforpapers" className="nav__sublink">Call for Papers</NavLink></li>
                <li><NavLink to="/authorguidelines" className="nav__sublink">Author Guidelines</NavLink></li>
                <li><NavLink to="/proceedings" className="nav__sublink">Proceedings</NavLink></li>
              </ul>
            </li>

            {/* CMT Acknowledgment - Static HTML */}
            <li>
              <a
                href="/cmtacknowledgment/index.html"
                className="nav__link"
              >
                CMT Acknowledgment
              </a>
            </li>

            {/* Registration */}
            <li>
              <NavLink to="/registration" className={linkClass}>
                Registration
              </NavLink>
            </li>

            {/* Partners */}
            <li>
              <NavLink to="/sponsors" className={linkClass}>
                Partners
              </NavLink>
            </li>

            {/* Contact */}
            <li>
              <NavLink to="/contact" className={linkClass}>
                Contact
              </NavLink>
            </li>

          </ul>
        </nav>
      </div>
    </header>
  );
}
