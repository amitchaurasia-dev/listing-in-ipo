import { Link } from "react-router-dom";
import ipoData from "../data/ipoData.json";

export default function ListingPerformance() {
  const listedIpos = ipoData.filter(
    (ipo) => ipo.status === "Listed" && ipo.listingPrice,
  );

  return (
    <div className="container page-section">
      <div className="page-title-bar">
        <h1>📊 IPO Listing Performance Tracker</h1>
        <p>
          Comparison of IPO Issue Price vs. Listing Day Price and Current Market
          Price (CMP)
        </p>
      </div>

      <div className="table-responsive panel-box">
        <table className="data-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Board</th>
              <th>Listing Date</th>
              <th>Subscription</th>
              <th>Issue Price</th>
              <th>Listing Price</th>
              <th>Listing Gain / Loss</th>
              <th>Current Price (CMP)</th>
              <th>Overall Return</th>
            </tr>
          </thead>
          <tbody>
            {listedIpos.map((ipo) => {
              const listingDiff = ipo.listingPrice - ipo.cutOffPrice;
              const listingPct = (
                (listingDiff / ipo.cutOffPrice) *
                100
              ).toFixed(2);
              const cmpPct = (
                ((ipo.cmp - ipo.cutOffPrice) / ipo.cutOffPrice) *
                100
              ).toFixed(2);

              return (
                <tr key={ipo.id}>
                  <td>
                    <Link to={`/ipo/${ipo.id}`} className="table-link">
                      {ipo.companyName}
                    </Link>
                    <div className="sub-label">{ipo.symbol}</div>
                  </td>
                  <td>{ipo.board}</td>
                  <td>{ipo.listingDate}</td>
                  <td>
                    <strong>{ipo.subscription.total}x</strong>
                  </td>
                  <td>₹{ipo.cutOffPrice}</td>
                  <td>
                    <strong>₹{ipo.listingPrice}</strong>
                  </td>
                  <td
                    className={
                      listingDiff >= 0
                        ? "text-green font-bold"
                        : "text-red font-bold"
                    }
                  >
                    {listingDiff >= 0
                      ? `+₹${listingDiff} (+${listingPct}%)`
                      : `-₹${Math.abs(listingDiff)} (${listingPct}%)`}
                  </td>
                  <td>₹{ipo.cmp}</td>
                  <td
                    className={
                      cmpPct >= 0
                        ? "text-green font-bold"
                        : "text-red font-bold"
                    }
                  >
                    {cmpPct >= 0 ? `+${cmpPct}%` : `${cmpPct}%`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
