
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white">

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Sparkles size={22} />
              </div>

              <span className="text-xl font-bold text-gray-900">
                GenzTech
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-500">
              Discover opportunities, compete with developers
              and grow your skills with GenzTech.
            </p>

            <p className="mt-4 text-sm font-semibold text-blue-600">
              Discover. Compete. Grow.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link to="/explore" className="hover:text-blue-600">
                  All Opportunities
                </Link>
              </li>

              <li>
                <Link to="/hackathons" className="hover:text-blue-600">
                  Hackathons
                </Link>
              </li>

              <li>
                <Link to="/contests" className="hover:text-blue-600">
                  Coding Contests
                </Link>
              </li>

              <li>
                <Link to="/workshops" className="hover:text-blue-600">
                  Workshops
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">
              Platform
            </h3>

            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link to="/" className="hover:text-blue-600">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-blue-600">
                  Login
                </Link>
              </li>

              <li>
                <Link to="/register" className="hover:text-blue-600">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-5 font-bold text-gray-900">
              Connect With Us
            </h3>

            <p className="text-sm leading-6 text-gray-500">
              Follow our journey and stay connected with the
              developer community.
            </p>

            <div className="mt-5 flex items-center gap-3">

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-sm font-bold text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              >
                in
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-sm font-bold text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              >
                X
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-gray-500">
            © {currentYear} GenzTech. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-sm text-gray-500">
            Made for the next generation of developers
            <Sparkles size={15} className="text-blue-600" />
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
