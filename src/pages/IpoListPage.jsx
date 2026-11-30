import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ipoData from "../data/ipoData.json";
import IpoCard from "../components/IpoCard";

export default function IpoListPage({ defaultStatus = "All" }) {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [statusFilter, setStatusFilter] = useState(defaultStatus);
  const [boardFilter, setBoardFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState(initialQuery);

  useEffect(() => {
    setStatusFilter(defaultStatus);
  }, [defaultStatus]);

  useEffect(() => {
    if (searchParams.get("q") !== null) {
      setSearchTerm(searchParams.get("q"));
    }
  }, [searchParams]);

  const filteredIpos = ipoData.filter((ipo) => {
    const matchesStatus = statusFilter === "All" || ipo.status === statusFilter;
    const matchesBoard = boardFilter === "All" || ipo.board === boardFilter;
    const matchesSearch =
      ipo.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ipo.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ipo.sector.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesBoard && matchesSearch;
  });

  const statuses = ["All", "Open", "Upcoming", "Closed", "Listed"];

  return (
    <div className="container page-section">
      <div className="page-title-bar">
        <h1>
          {statusFilter === "All" ? "All IPO Listings" : `${statusFilter} IPOs`}
        </h1>
        <p>Filter and search across Mainboard &amp; SME public issues</p>
      </div>

      {/* Filter & Search Bar */}
      <div className="filter-bar">
        <div className="status-tabs">
          {statuses.map((st) => (
            <button
              key={st}
              className={`tab-btn ${statusFilter === st ? "active" : ""}`}
              onClick={() => setStatusFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="filter-controls">
          <select
            value={boardFilter}
            onChange={(e) => setBoardFilter(e.target.value)}
            className="select-input"
          >
            <option value="All">All Boards (Mainboard + SME)</option>
            <option value="Mainboard">Mainboard Only</option>
            <option value="SME">SME Only</option>
          </select>

          <input
            type="text"
            className="search-input"
            placeholder="Search by company or sector..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="results-meta">
        Showing <strong>{filteredIpos.length}</strong> IPO
        {filteredIpos.length !== 1 ? "s" : ""}
      </div>

      {filteredIpos.length > 0 ? (
        <div className="cards-grid">
          {filteredIpos.map((ipo) => (
            <IpoCard key={ipo.id} ipo={ipo} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No matching IPOs found</h3>
          <p>Try clearing your search term or switching the status filter.</p>
          <button
            className="btn-primary"
            onClick={() => {
              setStatusFilter("All");
              setBoardFilter("All");
              setSearchTerm("");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
