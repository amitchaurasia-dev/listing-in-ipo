import { Link } from "react-router-dom";

export default function IpoCard({ ipo }) {
  const gmpPercent = ((ipo.gmp / ipo.cutOffPrice) * 100).toFixed(1);
  const estListing = ipo.cutOffPrice + ipo.gmp;
  const minInvestment = (ipo.cutOffPrice * ipo.lotSize).toLocaleString("en-IN");

  const getStatusClass = (status) => {
    switch (status) {
      case "Open":
        return "badge badge-open";
      case "Upcoming":
        return "badge badge-upcoming";
      case "Closed":
        return "badge badge-closed";
      case "Listed":
        return "badge badge-listed";
      default:
        return "badge";
    }
  };

  return (
    <div className="ipo-card">
      <div className="ipo-card-header">
        <div>
          <span
            className={`board-tag ${ipo.board === "SME" ? "sme" : "mainboard"}`}
          >
            {ipo.board}
          </span>
          <span className="sector-text">{ipo.sector}</span>
        </div>
        <span className={getStatusClass(ipo.status)}>{ipo.status}</span>
      </div>

      <h3 className="ipo-card-title">
        <Link to={`/ipo/${ipo.id}`}>{ipo.companyName}</Link>
      </h3>
      <p className="ipo-dates">
        Offer Window: <strong>{ipo.openDate}</strong> –{" "}
        <strong>{ipo.closeDate}</strong>
      </p>

      <div className="ipo-metrics">
        <div className="metric-box">
          <span>Price Band</span>
          <strong>{ipo.priceBand}</strong>
        </div>
        <div className="metric-box">
          <span>Lot Size</span>
          <strong>{ipo.lotSize} Shares</strong>
        </div>
        <div className="metric-box">
          <span>Issue Size</span>
          <strong>₹{ipo.issueSizeCr} Cr</strong>
        </div>
        <div className="metric-box">
          <span>Min. Investment</span>
          <strong>₹{minInvestment}</strong>
        </div>
      </div>

      <div className="ipo-card-footer">
        <div className="gmp-pill">
          <span>GMP: </span>
          <strong className={ipo.gmp >= 0 ? "text-green" : "text-red"}>
            {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
            {gmpPercent}%)
          </strong>
          <span className="est-price"> | Est: ₹{estListing}</span>
        </div>

        <Link to={`/ipo/${ipo.id}`} className="btn-details">
          View Details →
        </Link>
      </div>
    </div>
  );
}
