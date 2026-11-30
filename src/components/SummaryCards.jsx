export default function SummaryCards({ ipos }) {
  const openCount = ipos.filter((i) => i.status === "Open").length;
  const upcomingCount = ipos.filter((i) => i.status === "Upcoming").length;
  const totalPipelineCr = ipos
    .filter((i) => i.status === "Open" || i.status === "Upcoming")
    .reduce((acc, item) => acc + item.issueSizeCr, 0);

  const listedIpos = ipos.filter(
    (i) => i.status === "Listed" && i.listingPrice,
  );
  const avgListingGain =
    listedIpos.length > 0
      ? (
          listedIpos.reduce(
            (acc, item) =>
              acc +
              ((item.listingPrice - item.cutOffPrice) / item.cutOffPrice) * 100,
            0,
          ) / listedIpos.length
        ).toFixed(1)
      : 0;

  return (
    <section className="summary-grid">
      <div className="summary-card">
        <span className="summary-label">Current / Open IPOs</span>
        <div className="summary-value text-green">{openCount} Live</div>
        <span className="summary-hint">Accepting ASBA / UPI bids today</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">Upcoming IPOs</span>
        <div className="summary-value text-blue">{upcomingCount} Scheduled</div>
        <span className="summary-hint">Opening over the next 2 weeks</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">Active Issue Pipeline</span>
        <div className="summary-value">
          ₹{totalPipelineCr.toLocaleString("en-IN")} Cr
        </div>
        <span className="summary-hint">Mainboard & SME combined</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">Avg. Listing Gain</span>
        <div className="summary-value text-emerald">+{avgListingGain}%</div>
        <span className="summary-hint">
          Across {listedIpos.length} recent debuts
        </span>
      </div>
    </section>
  );
}
