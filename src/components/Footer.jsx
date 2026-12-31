import { Link } from "react-router-dom";

import {
  Sparkles,
  ArrowUpRight,
  ArrowUp,
  Mail,
  Heart,
  Code2,
} from "lucide-react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";

/* Data lives outside the component, so it is not re-created on every render */
const exploreLinks = [
  { name: "Explore Opportunities", path: "/explore" },
  { name: "Hackathons", path: "/hackathons" },
  { name: "Coding Contests", path: "/contests" },
  { name: "Workshops", path: "/workshops" },
  { name: "Free Courses", path: "/courses" },
];

const platformLinks = [
  { name: "Home", path: "/" },
  { name: "Login", path: "/login" },
  { name: "Get Started", path: "/register" },
];

// Replace these with your real profile URLs
const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedin },
  { name: "X (Twitter)", href: "https://x.com", icon: FaXTwitter },
];

// Visible outline for people who navigate with the keyboard
const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";

/* Reusable column, used for both "Explore" and "Platform" */
function FooterColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
        {title}
      </h3>

      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`group inline-flex items-center gap-2 rounded text-sm text-gray-400 transition hover:text-blue-400 ${focusRing}`}
            >
              {link.name}
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#0B1120] text-white">
      {/* Gradient line at the top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Main footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-b border-white/10 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              to="/"
              className={`group inline-flex items-center gap-3 rounded-xl ${focusRing}`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20 transition group-hover:scale-105">
                <Sparkles size={23} aria-hidden="true" />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                Genz<span className="text-blue-400">Tech</span>
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              Your destination to discover opportunities, build skills, compete
              with developers and grow your tech career.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-green-400 motion-safe:animate-pulse" />
              <span className="text-xs font-medium text-gray-300">
                Built for the next generation
              </span>
            </div>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Platform" links={platformLinks} />

          {/* Connect */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Connect With Us
            </h3>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Join the developer community and stay updated with exciting tech
              opportunities.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400 ${focusRing}`}
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>

            <a
              href="mailto:hello@genztech.com"
              className={`mt-6 inline-flex items-center gap-2 rounded text-sm text-gray-400 transition hover:text-blue-400 ${focusRing}`}
            >
              <Mail size={16} aria-hidden="true" />
              Contact Us
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:text-left">
          <p className="text-sm text-gray-400">
            © {currentYear} GenzTech. All rights reserved.
          </p>

          <p className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-gray-400">
            Made with
            <Heart
              size={14}
              aria-label="love"
              className="fill-red-500 text-red-500"
            />
            for developers
            <Code2 size={15} aria-hidden="true" className="ml-1 text-blue-400" />
          </p>

          <div className="flex items-center gap-4">
            <p className="text-sm font-semibold tracking-wide text-gray-400">
              Discover.
              <span className="text-blue-400"> Compete.</span>
              <span className="text-purple-400"> Grow.</span>
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 transition hover:border-blue-400/40 hover:text-blue-400 ${focusRing}`}
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;