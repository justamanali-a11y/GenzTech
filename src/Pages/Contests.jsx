
import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Code2,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

import ContestHero from "../components/contests/ContestHero";
import ContestFilters from "../components/contests/ContestFilters";
import { getCodeforcesContests } from "../services/contest";

function Contests() {
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("soonest");

  async function fetchContests() {
    setLoading(true);

    try {
      const data = await getCodeforcesContests();
      setContests(data);
    } catch (error) {
      console.error("Contest fetching error:", error);
      setContests([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchContests();
  }, []);

  // Search and sorting logic
  const filteredContests = useMemo(() => {
    const result = contests.filter((contest) =>
      contest.name.toLowerCase().includes(search.toLowerCase().trim())
    );

    result.sort((a, b) => {
      if (sort === "latest") {
        return b.startTimeSeconds - a.startTimeSeconds;
      }

      return a.startTimeSeconds - b.startTimeSeconds;
    });

    return result;
  }, [contests, search, sort]);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 lg:px-10">

        <ContestHero />

        <section className="mt-10">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">
                Competitive Programming
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                Upcoming Contests
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Discover upcoming coding competitions.
              </p>
            </div>

            <button
              onClick={fetchContests}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          <ContestFilters
            search={search}
            setSearch={setSearch}
            sort={sort}
            setSort={setSort}
          />

          {loading ? (
            <p className="py-16 text-center text-gray-500">
              Loading upcoming contests...
            </p>
          ) : filteredContests.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
              <Code2 size={40} className="mx-auto text-gray-400" />

              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                No contests found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try searching with another contest name.
              </p>
            </div>
          ) : (
            <>
              <p className="mb-5 text-sm text-gray-500">
                Showing {filteredContests.length} of {contests.length} contests
              </p>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredContests.map((contest) => (
                  <div
                    key={contest.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Code2 size={23} />
                      </div>

                      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                        Codeforces
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900">
                      {contest.name}
                    </h3>

                    <div className="my-5 flex items-center gap-3 border-y border-gray-100 py-4 text-sm text-gray-600">
                      <CalendarDays size={18} className="text-blue-600" />

                      {new Date(
                        contest.startTimeSeconds * 1000
                      ).toLocaleString()}
                    </div>

                    <a
                      href={`https://codeforces.com/contest/${contest.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Explore Contest
                      <ExternalLink size={16} />
                    </a>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Contests;
