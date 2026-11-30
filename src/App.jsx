import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import IpoListPage from "./pages/IpoListPage";
import IpoDetails from "./pages/IpoDetails";
import GmpTracker from "./pages/GmpTracker";
import ListingPerformance from "./pages/ListingPerformance";

export default function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ipos" element={<IpoListPage defaultStatus="All" />} />
          <Route
            path="/open-ipos"
            element={<IpoListPage defaultStatus="Open" />}
          />
          <Route
            path="/upcoming-ipos"
            element={<IpoListPage defaultStatus="Upcoming" />}
          />
          <Route
            path="/closed-ipos"
            element={<IpoListPage defaultStatus="Closed" />}
          />
          <Route
            path="/listed-ipos"
            element={<IpoListPage defaultStatus="Listed" />}
          />
          <Route path="/gmp" element={<GmpTracker />} />
          <Route path="/listing-performance" element={<ListingPerformance />} />
          <Route path="/ipo/:id" element={<IpoDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
