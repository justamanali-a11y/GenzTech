
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Code2,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getCodeforcesContests } from "../services/contest";

function UpcomingContests() {
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchContests() {
      try {
        const data = await getCodeforcesContests();
        setContests(data);
      } catch (error) {
        console.error("Failed to load contests:", error);
        setError("Unable to load contests. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchContests();
  }, []);

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10">

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-600">
            Improve Your Skills
          </p>

          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Upcoming Coding Contests
          </h2>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Practice, compete and improve your problem-solving skills.
          </p>
        </div>

        <Link
          to="/contests"
          className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          View All <ArrowRight size={17} />
        </Link>
      </div>

      {loading ? (
        <p className="py-10 text-center text-gray-500">
          Loading contests...
        </p>
      ) : error ? (
        <p className="py-10 text-center text-red-500">
          {error}
        </p>
      ) : contests.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          No upcoming contests found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {contests.slice(0, 3).map((contest) => (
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

              <h3 className="text-xl font-bold text-gray-900">
                {contest.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Platform: Codeforces
              </p>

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
      )}
    </section>
  );
}

export default UpcomingContests;
