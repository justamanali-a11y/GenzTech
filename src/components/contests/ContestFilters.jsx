
import { Search, SlidersHorizontal } from "lucide-react";

function ContestFilters({ search, setSearch, sort, setSort }) {
  return (
    <div className="mb-7 rounded-2xl border border-gray-200 bg-white p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Search */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Search Contest
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-blue-500">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by contest name..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {/* Sorting */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Sort Contests
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
            <SlidersHorizontal size={18} className="text-gray-400" />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            >
              <option value="soonest">Soonest First</option>
              <option value="latest">Latest First</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ContestFilters;
