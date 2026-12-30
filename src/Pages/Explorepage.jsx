
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

// Common event data import
import { opportunities as eventData } from "../data/opportunities";

import {
  Search,
  SlidersHorizontal,
  CalendarDays,
  MapPin,
  Bookmark,
} from "lucide-react";

// Available category filters
const categories = [
  "All",
  "Hackathon",
  "Coding Contest",
  "Workshop",
  "Tech Event",
];

function ExplorePage() {
  // Navigation for Event Details page
  const navigate = useNavigate();

  // Read and update URL query parameters
  const [searchParams, setSearchParams] = useSearchParams();

  // Search input state: URL se initial search value read hogi
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  // Selected category state
  const [activeCategory, setActiveCategory] = useState("All");

  // Saved opportunities state
  const [savedItems, setSavedItems] = useState([]);

  // Toast notification state
  const [toast, setToast] = useState("");

  // URL change hone par search input ko sync karo
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  // Search and category filtering
  const filteredOpportunities = useMemo(() => {
    return eventData.filter((item) => {
      const searchText = search.toLowerCase().trim();

      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      // Search in title, organizer and description
      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.organizer.toLowerCase().includes(searchText) ||
        item.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  // Bookmark toggle with notification
  const toggleSave = (id) => {
    const alreadySaved = savedItems.includes(id);

    setSavedItems((prev) =>
      alreadySaved
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

    setToast(
      alreadySaved
        ? "Bookmark removed!"
        : "Opportunity bookmarked successfully!"
    );

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  // Reset search, URL query and category filters
  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");

    // URL se search parameter remove karo
    setSearchParams({}, { replace: true });
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9]">

      {/* Bookmark Toast Notification */}
      {toast && (
        <div className="fixed right-5 top-5 z-50 rounded-xl border border-green-200 bg-white px-5 py-3 shadow-lg">
          <p className="text-sm font-semibold text-green-700">
            ✓ {toast}
          </p>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Page Header */}
        <section className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Explore Opportunities
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Discover. Participate.{" "}
            <span className="text-blue-600">Grow.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Discover hackathons, coding contests, workshops and
            exciting tech events to build your skills and career.
          </p>
        </section>

        {/* Search Bar */}
        <section className="mb-7">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-blue-500">
            <Search size={20} className="text-gray-400" />

            <input
              type="text"
              value={search}
              // Search state aur URL dono update honge
              onChange={(e) => {
                const value = e.target.value;

                setSearch(value);

                if (value.trim()) {
                  setSearchParams(
                    { search: value },
                    { replace: true }
                  );
                } else {
                  setSearchParams({}, { replace: true });
                }
              }}
              placeholder="Search opportunities, contests, hackathons..."
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </div>
        </section>

        {/* Category Filters */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal size={17} className="text-gray-600" />

            <h2 className="font-semibold text-gray-900">
              Browse Categories
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Results Information */}
        <section className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Explore Opportunities
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredOpportunities.length} opportunities found
            </p>
          </div>
        </section>

        {/* Opportunity Cards */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredOpportunities.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl border border-gray-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >

              {/* Category and Bookmark */}
              <div className="mb-5 flex items-start justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {item.category}
                </span>

                {/* Bookmark Button */}
                <button
                  type="button"
                  onClick={() => toggleSave(item.id)}
                  aria-label={
                    savedItems.includes(item.id)
                      ? "Remove bookmark"
                      : "Save opportunity"
                  }
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all ${
                    savedItems.includes(item.id)
                      ? "border-blue-200 bg-blue-100 text-blue-600"
                      : "border-gray-300 bg-white text-gray-600 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <Bookmark
                    size={20}
                    strokeWidth={2}
                    fill={
                      savedItems.includes(item.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
              </div>

              {/* Opportunity Title */}
              <h3 className="mb-2 text-lg font-bold text-gray-900 transition group-hover:text-blue-600">
                {item.title}
              </h3>

              {/* Organizer */}
              <p className="mb-4 text-sm text-gray-500">
                {item.organizer}
              </p>

              {/* Description */}
              <p className="mb-5 min-h-10 text-sm leading-5 text-gray-600">
                {item.description}
              </p>

              {/* Deadline and Eligibility */}
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <CalendarDays size={15} />
                  Deadline: {item.deadline}
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MapPin size={15} />
                  {item.mode}
                </div>

                <p className="text-xs font-medium text-gray-600">
                  Eligibility: {item.eligibility}
                </p>
              </div>

              {/* Navigate to Event Details */}
              <button
                type="button"
                onClick={() => navigate(`/explore/${item.id}`)}
                className="mt-5 w-full rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
              >
                View Details
              </button>

            </article>
          ))}

        </section>

        {/* Empty Search Result */}
        {filteredOpportunities.length === 0 && (
          <div className="py-16 text-center">
            <Search size={32} className="mx-auto mb-3 text-gray-300" />

            <h3 className="font-semibold text-gray-800">
              No opportunities found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another search or category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </main>
  );
}

export default ExplorePage;
