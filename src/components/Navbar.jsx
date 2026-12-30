
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  Search,
  Sparkles,
  Compass,
  Trophy,
  Code2,
  GraduationCap,
  BookOpen,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Navbar navigation links with consistent Lucide icons
  const navLinks = [
    {
      name: "Explore",
      path: "/explore",
      icon: Compass,
    },
    {
      name: "Hackathons",
      path: "/hackathons",
      icon: Trophy,
    },
    {
      name: "Coding Contests",
      path: "/contests",
      icon: Code2,
    },
    {
      name: "Workshops",
      path: "/workshops",
      icon: GraduationCap,
    },
    {
      name: "Free Courses",
      path: "/courses",
      icon: BookOpen,
    },
  ];

  // Global search
  const handleSearch = (e) => {
    e.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) return;

    navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);

    setQuery("");
    setMenuOpen(false);
  };

  // Active navigation style
  const isActive = (path) => {
    if (path === "/explore") {
      return (
        location.pathname === "/explore" &&
        !location.pathname.includes("/explore/")
      );
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex h-20 items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Sparkles size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900">
                GenzTech
              </h1>

              <p className="text-[9px] font-semibold uppercase tracking-widest text-gray-500">
                Discover. Compete. Grow.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                  }`}
                >
                  <Icon
                    size={18}
                    strokeWidth={2}
                    className={active ? "text-blue-600" : "text-gray-500"}
                  />

                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            className="relative hidden max-w-xs flex-1 lg:block"
          >
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search opportunities..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </form>

          {/* Authentication Buttons */}
          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-700 transition hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="space-y-3 border-t border-gray-100 py-4 md:hidden">

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search opportunities..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </form>

            {/* Mobile Navigation */}
            <nav className="space-y-1">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-xl p-3 text-sm font-semibold transition ${
                      active
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={20} strokeWidth={2} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Authentication */}
            <div className="flex gap-3 border-t border-gray-100 pt-3">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-xl bg-blue-600 py-3 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </div>

          </div>
        )}

      </div>
    </header>
  );
}

export default Navbar;
