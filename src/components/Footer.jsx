import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-brand">Listing in IPO</h3>
          <p className="footer-desc">
            India&apos;s primary market tracker for Mainboard &amp; SME IPO
            schedules, Grey Market Premium (GMP) trends, subscription figures,
            and listing day performance.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/open-ipos">Current / Open IPOs</Link>
            </li>
            <li>
              <Link to="/upcoming-ipos">Upcoming IPOs</Link>
            </li>
            <li>
              <Link to="/closed-ipos">Closed IPOs</Link>
            </li>
            <li>
              <Link to="/listed-ipos">Recently Listed IPOs</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Analytics</h4>
          <ul>
            <li>
              <Link to="/gmp">Live IPO GMP Tracker</Link>
            </li>
            <li>
              <Link to="/listing-performance">Listing Gain / Loss</Link>
            </li>
            <li>
              <Link to="/ipos">Complete IPO Directory</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            Disclaimer: All company names, dates, price bands, subscription
            data, and GMP figures on <strong>Listing in IPO</strong> are
            simulated dummy data created for demonstration and evaluation
            purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
