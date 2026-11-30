import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import ipoData from "../data/ipoData.json";

export default function IpoDetails() {
  const { id } = useParams();
  const ipo = ipoData.find((item) => item.id === id);
  const [lots, setLots] = useState(1);

  if (!ipo) {
    return (
      <div className="container page-section empty-state">
        <h2>IPO Not Found</h2>
        <p>The requested IPO record does not exist.</p>
        <Link to="/ipos" className="btn-primary">
          Back to All IPOs
        </Link>
      </div>
    );
  }

  const totalShares = lots * ipo.lotSize;
  const totalInvestment = totalShares * ipo.cutOffPrice;
  const estimatedGain = totalShares * ipo.gmp;
  const gmpPercent = ((ipo.gmp / ipo.cutOffPrice) * 100).toFixed(1);

  return (
    <div className="container page-section">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/ipos">IPOs</Link> /{" "}
        <span>{ipo.companyName}</span>
      </div>

      {/* Company Header */}
      <div className="details-header-card">
        <div>
          <div className="badge-row">
            <span
              className={`board-tag ${ipo.board === "SME" ? "sme" : "mainboard"}`}
            >
              {ipo.board} IPO
            </span>
            <span className="sector-text">{ipo.sector}</span>
            <span className={`badge badge-${ipo.status.toLowerCase()}`}>
              {ipo.status}
            </span>
          </div>
          <h1>{ipo.companyName}</h1>
          <p className="company-about">{ipo.about}</p>
        </div>

        <div className="gmp-highlight-box">
          <span>Current Grey Market Premium</span>
          <div
            className={`gmp-big ${ipo.gmp >= 0 ? "text-green" : "text-red"}`}
          >
            {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
            {gmpPercent}%)
          </div>
          <small>Est. Listing Price: ₹{ipo.cutOffPrice + ipo.gmp}</small>
        </div>
      </div>

      {/* Key IPO Details & Timeline */}
      <div className="details-two-col">
        <div className="panel-box">
          <h3>📋 IPO Issue Details</h3>
          <table className="info-table">
            <tbody>
              <tr>
                <td>NSE/BSE Symbol</td>
                <td>
                  <strong>{ipo.symbol}</strong>
                </td>
              </tr>
              <tr>
                <td>Price Band</td>
                <td>
                  <strong>{ipo.priceBand} per share</strong>
                </td>
              </tr>
              <tr>
                <td>Lot Size</td>
                <td>
                  <strong>{ipo.lotSize} Shares</strong>
                </td>
              </tr>
              <tr>
                <td>Total Issue Size</td>
                <td>
                  <strong>₹{ipo.issueSizeCr} Crores</strong>
                </td>
              </tr>
              <tr>
                <td>Fresh Issue</td>
                <td>₹{ipo.freshIssueCr} Crores</td>
              </tr>
              <tr>
                <td>Offer For Sale (OFS)</td>
                <td>₹{ipo.ofsCr} Crores</td>
              </tr>
              <tr>
                <td>Registrar</td>
                <td>{ipo.registrar}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="panel-box">
          <h3>📅 Tentative IPO Timetable</h3>
          <ul className="timeline-list">
            <li>
              <span>IPO Open Date</span>
              <strong>{ipo.openDate}</strong>
            </li>
            <li>
              <span>IPO Close Date</span>
              <strong>{ipo.closeDate}</strong>
            </li>
            <li>
              <span>Basis of Allotment</span>
              <strong>{ipo.allotmentDate}</strong>
            </li>
            <li>
              <span>Listing Date (NSE / BSE)</span>
              <strong>{ipo.listingDate}</strong>
            </li>
          </ul>
        </div>
      </div>

      {/* Subscription Status & Lot Calculator */}
      <div className="details-two-col">
        <div className="panel-box">
          <h3>📊 Live Subscription Status</h3>
          {ipo.status === "Upcoming" ? (
            <p className="muted-note">
              Subscription figures will be updated once bidding opens on{" "}
              {ipo.openDate}.
            </p>
          ) : (
            <table className="info-table">
              <thead>
                <tr>
                  <th>Investor Category</th>
                  <th>Subscription (Times)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Qualified Institutional Buyers (QIB)</td>
                  <td>
                    <strong>{ipo.subscription.qib}x</strong>
                  </td>
                </tr>
                <tr>
                  <td>Non-Institutional Investors (NII / HNI)</td>
                  <td>
                    <strong>{ipo.subscription.nii}x</strong>
                  </td>
                </tr>
                <tr>
                  <td>Retail Individual Investors (RII)</td>
                  <td>
                    <strong>{ipo.subscription.retail}x</strong>
                  </td>
                </tr>
                <tr className="total-row">
                  <td>Total Subscription</td>
                  <td>
                    <strong>{ipo.subscription.total}x</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Interactive Lot Calculator */}
        <div className="panel-box calculator-box">
          <h3>🧮 IPO Investment &amp; GMP Calculator</h3>
          <div className="calc-control">
            <label htmlFor="lotInput">Number of Lots:</label>
            <input
              id="lotInput"
              type="number"
              min="1"
              max="50"
              value={lots}
              onChange={(e) => setLots(Math.max(1, Number(e.target.value)))}
            />
          </div>
          <div className="calc-results">
            <div>
              <span>Total Shares:</span>
              <strong>{totalShares} Shares</strong>
            </div>
            <div>
              <span>Application Amount:</span>
              <strong>₹{totalInvestment.toLocaleString("en-IN")}</strong>
            </div>
            <div>
              <span>Est. Listing Profit (at GMP):</span>
              <strong
                className={estimatedGain >= 0 ? "text-green" : "text-red"}
              >
                {estimatedGain >= 0
                  ? `+₹${estimatedGain.toLocaleString("en-IN")}`
                  : `-₹${Math.abs(estimatedGain).toLocaleString("en-IN")}`}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Company Financials */}
      <div className="panel-box">
        <h3>🏦 Company Financial Performance (₹ in Crores)</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Financial Year</th>
              <th>Total Revenue</th>
              <th>Profit After Tax (PAT)</th>
              <th>Net Worth</th>
            </tr>
          </thead>
          <tbody>
            {ipo.financials.map((fin) => (
              <tr key={fin.year}>
                <td>
                  <strong>{fin.year}</strong>
                </td>
                <td>₹{fin.revenue} Cr</td>
                <td>₹{fin.profit} Cr</td>
                <td>₹{fin.netWorth} Cr</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
