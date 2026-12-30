
import { useMemo, useState } from "react";
import { opportunities } from "../data/opportunities";

import {
  Search,
  SlidersHorizontal,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Trophy,
} from "lucide-react";

function Hackathons() {
  const [mode, setMode] = useState("All");
  const [search, setSearch] = useState("");

  // Only show hackathons
  const hackathons = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesCategory = item.category === "Hackathon";

      const matchesMode =
        mode === "All" || item.mode === mode;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.organizer.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesMode && matchesSearch;
    });
  }, [mode, search]);

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-4 py-10 sm:px-6 lg:px-10">

      {/* Page Header */}
      <section className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
          <Trophy size={16} />
          HACKATHON DISCOVERY
        </div>

        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Discover Hackathons
        </h1>

        <p className="mt-3 max-w-2xl text-gray-500">
          Explore exciting hackathons, collaborate with developers
          and turn your ideas into real-world solutions.
        </p>
      </section>

      {/* Search and Filters */}
      <section className="mb-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search hackathons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-gray-500" />

          {["All", "Online", "Offline"].map((item) => (
            <button
              key={item}
              onClick={() => setMode(item)}
              className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                mode === item
                  ? "bg-blue-600 text-white"
                  : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-900">{hackathons.length}</span> hackathons
        </p>
      </div>

      {/* Hackathon Cards */}
      {hackathons.length > 0 ? (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hackathons.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                  {item.category}
                </span>

                <span className="text-sm text-gray-500">
                  {item.mode}
                </span>
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                {item.title}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Organized by {item.organizer}
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-600">
                {item.description}
              </p>

              <div className="mt-5 space-y-3 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CalendarDays size={17} />
                  Deadline: {item.deadline}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin size={17} />
                  {item.eligibility}
                </div>
              </div>

              <button
                type="button"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                View Details
                <ArrowUpRight size={18} />
              </button>
            </article>
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center">
          <Trophy size={36} className="mx-auto text-gray-300" />

          <h2 className="mt-4 text-lg font-semibold text-gray-900">
            No hackathons found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Try changing your search or filters.
          </p>
        </div>
      )}

    </main>
  );
}

export default Hackathons;
