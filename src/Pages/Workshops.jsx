
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { opportunities } from "../data/opportunities";

import {
  CalendarDays,
  MapPin,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

function Workshops() {
  const navigate = useNavigate();

  // Selected mode filter
  const [mode, setMode] = useState("All");

  // Get only workshops from common opportunities data
  const workshops = useMemo(() => {
    return opportunities.filter((item) => {
      const isWorkshop = item.category === "Workshop";
      const matchesMode = mode === "All" || item.mode === mode;

      return isWorkshop && matchesMode;
    });
  }, [mode]);

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-4 py-10 sm:px-6 lg:px-10">

      {/* Page Header */}
      <section className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-600">
          <BookOpen size={16} />
          WORKSHOP DISCOVERY
        </div>

        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Discover Workshops
        </h1>

        <p className="mt-3 max-w-2xl text-gray-500">
          Explore practical workshops, learn new technologies
          and improve your development skills.
        </p>
      </section>

      {/* Mode Filters */}
      <section className="mb-8 flex flex-wrap items-center gap-3">
        <span className="mr-2 text-sm font-medium text-gray-600">
          Filter by mode:
        </span>

        {["All", "Online", "Offline"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={`rounded-xl px-5 py-2.5 text-sm font-medium transition ${
              mode === item
                ? "bg-purple-600 text-white"
                : "border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            {item}
          </button>
        ))}
      </section>

      {/* Workshop Count */}
      <p className="mb-6 text-sm text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-900">
          {workshops.length}
        </span>{" "}
        workshops
      </p>

      {/* Workshop Cards */}
      {workshops.length > 0 ? (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workshops.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-600">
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

              {/* Navigate to Event Details */}
              <button
                type="button"
                onClick={() => navigate(`/explore/${item.id}`)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                View Details
                <ArrowUpRight size={18} />
              </button>
            </article>
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center">
          <BookOpen size={36} className="mx-auto text-gray-300" />

          <h2 className="mt-4 text-lg font-semibold text-gray-900">
            No workshops found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Try selecting another mode.
          </p>
        </div>
      )}
    </main>
  );
}

export default Workshops;
