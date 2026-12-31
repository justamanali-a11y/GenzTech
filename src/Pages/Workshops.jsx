
import { useEffect, useState } from "react";
import { getWorkshops } from "../services/workshop";

import {
  CalendarDays,
  MapPin,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

function Workshops() {
  const [mode, setMode] = useState("All");
  const [workshops, setWorkshops] = useState([]);
  const [attribution, setAttribution] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch workshops from API
  const fetchWorkshops = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getWorkshops();

      setWorkshops(
        Array.isArray(result.workshops) ? result.workshops : []
      );

      setAttribution(result.attribution);
    } catch (err) {
      console.error("Workshop Fetch Error:", err);
      setError("Unable to load workshops. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkshops();
  }, []);

  // Filter workshops according to mode
  const filteredWorkshops = workshops.filter((item) => {
    if (mode === "All") return true;

    if (mode === "Online") {
      return item.mode === "online";
    }

    if (mode === "Offline") {
      return item.mode === "in_person";
    }

    return true;
  });

  // Format date
  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Convert API mode into readable text
  const formatMode = (value) => {
    if (value === "online") return "Online";
    if (value === "in_person") return "Offline";
    if (value === "hybrid") return "Hybrid";

    return "Mode not specified";
  };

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
      {!loading && !error && (
        <p className="mb-6 text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredWorkshops.length}
          </span>{" "}
          workshops
        </p>
      )}

      {/* Loading State */}
      {loading && (
        <div className="py-16 text-center text-gray-500">
          Loading workshops...
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 py-12 text-center">
          <p className="text-red-600">{error}</p>

          <button
            type="button"
            onClick={fetchWorkshops}
            className="mt-4 rounded-lg bg-purple-600 px-5 py-2 text-white hover:bg-purple-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Workshop Cards */}
      {!loading && !error && filteredWorkshops.length > 0 && (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredWorkshops.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
            >

              {/* Card Header */}
              <div className="mb-5 flex items-center justify-between gap-2">
                <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-600">
                  {item.category || "Workshop"}
                </span>

                <span className="text-sm text-gray-500">
                  {formatMode(item.mode)}
                </span>
              </div>

              {/* Workshop Title */}
              <h2 className="text-xl font-bold text-gray-900">
                {item.title}
              </h2>

              {/* Organizer */}
              <p className="mt-2 text-sm text-gray-500">
                Organized by {item.organizer || "Organizer not available"}
              </p>

              {/* Workshop Details */}
              <div className="mt-5 space-y-3 border-t border-gray-100 pt-5">

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CalendarDays size={17} />
                  Date: {formatDate(item.date)}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin size={17} />
                  {item.city || item.venue || "Location not specified"}
                </div>

                {/* Free or Paid Status */}
                <p className="text-sm font-medium text-gray-600">
                  {item.isFree === true
                    ? "Free Workshop"
                    : item.isFree === false
                    ? "Paid Workshop"
                    : "Fee not specified"}
                </p>

                {/* Workshop Topics */}
                {Array.isArray(item.topics) &&
                  item.topics.length > 0 && (
                    <p className="text-sm text-gray-500">
                      Topics: {item.topics.join(", ")}
                    </p>
                  )}

              </div>

              {/* External Event Link */}
              <a
                href={item.registerUrl || item.eventUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!item.registerUrl && !item.eventUrl) {
                    e.preventDefault();
                  }
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                View Details
                <ArrowUpRight size={18} />
              </a>

            </article>
          ))}

        </section>
      )}

      {/* Empty State */}
      {!loading && !error && filteredWorkshops.length === 0 && (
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

      {/* API Attribution */}
      {attribution?.url && (
        <p className="mt-10 text-center text-xs text-gray-400">
          Events data provided by{" "}
          <a
            href={attribution.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-purple-600"
          >
            Techsnap
          </a>
        </p>
      )}

    </main>
  );
}

export default Workshops;
