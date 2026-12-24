
import { useState } from "react";
import { Link } from "react-router";
import {
  Menu,
  X,
  Search,
  Sparkles,
  Trophy,
  Code2,
  BookOpen,
  Compass,
} from "lucide-react";

function Navbar({ onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navLinks = [
    { name: "Explore", path: "/explore", icon: Compass },
    { name: "Hackathons", path: "/hackathons", icon: Trophy },
    { name: "Coding Contests", path: "/contests", icon: Code2 },
    { name: "Free Courses", path: "/courses", icon: BookOpen },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <div className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-20 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Sparkles size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                GenzTech
              </h1>
              <p className="text-[9px] text-gray-500 font-semibold tracking-widest uppercase">
                Discover. Compete. Grow.
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition"
                >
                  <Icon size={17} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:block flex-1 max-w-xs relative"
          >
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search opportunities..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </form>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-700 hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">

            <form onSubmit={handleSearch} className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search opportunities..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none"
              />
            </form>

            {navLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Icon size={19} />
                  {item.name}
                </Link>
              );
            })}

            <div className="flex gap-3 pt-3 border-t border-gray-100">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-3 border border-gray-200 rounded-xl text-sm font-semibold"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold"
              >
                Get Started
              </Link>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Navbar;
