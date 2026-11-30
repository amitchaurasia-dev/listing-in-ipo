import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">📈</span>
          <div>
            <span className="brand-title">Listing in IPO</span>
            <span className="brand-sub">Primary Market Intelligence</span>
          </div>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/open-ipos" onClick={() => setMenuOpen(false)}>
            Open IPOs
          </NavLink>
          <NavLink to="/upcoming-ipos" onClick={() => setMenuOpen(false)}>
            Upcoming
          </NavLink>
          <NavLink to="/closed-ipos" onClick={() => setMenuOpen(false)}>
            Closed
          </NavLink>
          <NavLink to="/listed-ipos" onClick={() => setMenuOpen(false)}>
            Recently Listed
          </NavLink>
          <NavLink to="/gmp" onClick={() => setMenuOpen(false)}>
            IPO GMP
          </NavLink>
          <NavLink to="/listing-performance" onClick={() => setMenuOpen(false)}>
            Listing Gains
          </NavLink>
          <NavLink
            to="/ipos"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            All IPOs
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
