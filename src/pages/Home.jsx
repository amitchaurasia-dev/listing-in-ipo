import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ipoData from "../data/ipoData.json";
import SummaryCards from "../components/SummaryCards";
import IpoCard from "../components/IpoCard";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const openIpos = ipoData.filter((item) => item.status === "Open");
  const upcomingIpos = ipoData.filter((item) => item.status === "Upcoming");
  const closedIpos = ipoData.filter((item) => item.status === "Closed");
  const listedIpos = ipoData.filter((item) => item.status === "Listed");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/ipos?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="container page-section">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-text">
          <span className="hero-pill">
            NSE &amp; BSE Primary Market Tracker
          </span>
          <h1>Track Every Mainboard &amp; SME IPO in One Place</h1>
          <p>
            Monitor live subscription figures, Grey Market Premium (GMP), issue
            timelines, and listing day performance across Indian equity markets.
          </p>

          <form className="hero-search" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search company name, symbol, or sector (e.g., VayuGrid, FinTech)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">Search IPO</button>
          </form>
        </div>
      </div>

      {/* Market Overview Summary Cards */}
      <SummaryCards ipos={ipoData} />

      {/* Current / Open IPOs */}
      <div className="section-block">
        <div className="section-header">
          <div>
            <h2>🟢 Current / Open IPOs</h2>
            <p>Issues currently open for retail, NII, and QIB bidding</p>
          </div>
          <Link to="/open-ipos" className="view-all-link">
            View All Open ({openIpos.length}) →
          </Link>
        </div>
        <div className="cards-grid">
          {openIpos.map((ipo) => (
            <IpoCard key={ipo.id} ipo={ipo} />
          ))}
        </div>
      </div>

      {/* Upcoming IPOs */}
      <div className="section-block">
        <div className="section-header">
          <div>
            <h2>🔵 Upcoming IPOs</h2>
            <p>Companies scheduled to launch their public issue soon</p>
          </div>
          <Link to="/upcoming-ipos" className="view-all-link">
            View All Upcoming ({upcomingIpos.length}) →
          </Link>
        </div>
        <div className="cards-grid">
          {upcomingIpos.map((ipo) => (
            <IpoCard key={ipo.id} ipo={ipo} />
          ))}
        </div>
      </div>

      {/* Closed IPOs & Recently Listed Preview */}
      <div className="two-col-overview">
        <div className="panel-box">
          <div className="section-header">
            <h3>🟠 Closed IPOs (Awaiting Allotment/Listing)</h3>
            <Link to="/closed-ipos" className="view-all-link">
              See All →
            </Link>
          </div>
          <table className="compact-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Closed On</th>
                <th>Sub.</th>
                <th>GMP</th>
              </tr>
            </thead>
            <tbody>
              {closedIpos.map((ipo) => (
                <tr key={ipo.id}>
                  <td>
                    <Link to={`/ipo/${ipo.id}`} className="table-link">
                      {ipo.companyName}
                    </Link>
                    <div className="sub-label">{ipo.board}</div>
                  </td>
                  <td>{ipo.closeDate}</td>
                  <td>
                    <strong>{ipo.subscription.total}x</strong>
                  </td>
                  <td className="text-green">+₹{ipo.gmp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel-box">
          <div className="section-header">
            <h3>🟣 Recently Listed IPOs</h3>
            <Link to="/listing-performance" className="view-all-link">
              Full Scorecard →
            </Link>
          </div>
          <table className="compact-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Issue</th>
                <th>Listed</th>
                <th>Gain/Loss</th>
              </tr>
            </thead>
            <tbody>
              {listedIpos.map((ipo) => {
                const gainPct = (
                  ((ipo.listingPrice - ipo.cutOffPrice) / ipo.cutOffPrice) *
                  100
                ).toFixed(1);
                return (
                  <tr key={ipo.id}>
                    <td>
                      <Link to={`/ipo/${ipo.id}`} className="table-link">
                        {ipo.companyName}
                      </Link>
                      <div className="sub-label">{ipo.listingDate}</div>
                    </td>
                    <td>₹{ipo.cutOffPrice}</td>
                    <td>
                      <strong>₹{ipo.listingPrice}</strong>
                    </td>
                    <td
                      className={
                        gainPct >= 0
                          ? "text-green font-bold"
                          : "text-red font-bold"
                      }
                    >
                      {gainPct >= 0 ? `+${gainPct}%` : `${gainPct}%`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
