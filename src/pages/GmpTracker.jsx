import { useState } from "react";
import { Link } from "react-router-dom";
import ipoData from "../data/ipoData.json";

export default function GmpTracker() {
  const [boardFilter, setBoardFilter] = useState("All");

  const filtered = ipoData.filter(
    (ipo) => boardFilter === "All" || ipo.board === boardFilter,
  );

  return (
    <div className="container page-section">
      <div className="page-title-bar">
        <h1>🔥 Live IPO GMP (Grey Market Premium) Tracker</h1>
        <p>
          Unofficial grey market premium trends, estimated listing price, and
          profit per lot
        </p>
      </div>

      <div className="filter-bar">
        <div className="status-tabs">
          {["All", "Mainboard", "SME"].map((b) => (
            <button
              key={b}
              className={`tab-btn ${boardFilter === b ? "active" : ""}`}
              onClick={() => setBoardFilter(b)}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div className="table-responsive panel-box">
        <table className="data-table">
          <thead>
            <tr>
              <th>IPO Name</th>
              <th>Status</th>
              <th>Issue Price</th>
              <th>GMP (₹)</th>
              <th>Est. Listing Price</th>
              <th>Est. Gain %</th>
              <th>Est. Profit / Lot</th>
              <th>Listing Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ipo) => {
              const estPrice = ipo.cutOffPrice + ipo.gmp;
              const gainPct = ((ipo.gmp / ipo.cutOffPrice) * 100).toFixed(1);
              const profitPerLot = ipo.gmp * ipo.lotSize;

              return (
                <tr key={ipo.id}>
                  <td>
                    <Link to={`/ipo/${ipo.id}`} className="table-link">
                      {ipo.companyName}
                    </Link>
                    <div className="sub-label">
                      {ipo.board} • Lot: {ipo.lotSize}
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${ipo.status.toLowerCase()}`}>
                      {ipo.status}
                    </span>
                  </td>
                  <td>₹{ipo.cutOffPrice}</td>
                  <td
                    className={
                      ipo.gmp >= 0
                        ? "text-green font-bold"
                        : "text-red font-bold"
                    }
                  >
                    {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`}
                  </td>
                  <td>
                    <strong>₹{estPrice}</strong>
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
                  <td className={profitPerLot >= 0 ? "text-green" : "text-red"}>
                    {profitPerLot >= 0
                      ? `+₹${profitPerLot.toLocaleString("en-IN")}`
                      : `-₹${Math.abs(profitPerLot).toLocaleString("en-IN")}`}
                  </td>
                  <td>{ipo.listingDate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
