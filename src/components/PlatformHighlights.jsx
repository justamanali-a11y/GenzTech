
import {
  Sparkles,
  ArrowRight,
  Users,
  Trophy,
  Code2,
  CalendarDays,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";

function PlatformHighlights() {
  const stats = [
    { label: "Opportunities", value: "4+", icon: Trophy },
    { label: "Categories", value: "4+", icon: Code2 },
    { label: "Learning Modes", value: "2", icon: CalendarDays },
    { label: "Community", value: "1", icon: Users },
    { label: "Platform", value: "GenzTech", icon: Globe },
  ];

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Top Promotional Banners */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">

          {/* Left Banner */}
          <div className="relative flex min-h-[250px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#e5f1ff] p-6 text-center md:col-span-4">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-200/50 blur-2xl" />

            <div className="relative z-10">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                <Sparkles size={30} />
              </div>

              <p className="text-lg font-semibold text-blue-800">
                Welcome to
              </p>

              <h2 className="mt-1 text-4xl font-extrabold tracking-tight text-gray-900">
                GenzTech
              </h2>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-gray-600">
                Discover hackathons, coding contests and exciting opportunities.
              </p>

              <Link
                to="/explore"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Explore Now <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Right Banner */}
          <div className="relative flex min-h-[250px] items-center overflow-hidden rounded-3xl bg-gradient-to-r from-[#d8edff] via-[#c6e5ff] to-[#b5dcff] p-7 md:col-span-8 md:p-10">

            <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/30 blur-3xl" />

            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Spread the Word
                <br />
                About <span className="text-blue-600">GenzTech</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-gray-700 sm:text-base">
                Help your friends discover exciting opportunities,
                competitions, hackathons and workshops.
                Let's grow together!
              </p>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "GenzTech",
                      text: "Discover opportunities with GenzTech!",
                      url: window.location.origin,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.origin);
                    alert("Website link copied!");
                  }
                }}
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
              >
                Share Now <ArrowRight size={19} />
              </button>
            </div>

            {/* Decorative Community Graphic */}
            <div className="absolute bottom-5 right-6 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/70 p-4 shadow-lg backdrop-blur-md lg:flex">
              <div className="flex -space-x-3">
                {["A", "G", "S", "R"].map((letter, index) => (
                  <div
                    key={letter}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-white text-sm font-bold text-white ${
                      ["bg-blue-600", "bg-indigo-500", "bg-sky-600", "bg-violet-500"][index]
                    }`}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">
                  Growing Together
                </p>
                <p className="text-xs text-gray-500">
                  Next generation of developers
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Community Highlight */}
        <div className="mt-16">
          <p className="mb-3 text-sm font-medium text-gray-500">
            Profiles
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-5xl font-black tracking-tight text-gray-900 sm:text-7xl lg:text-8xl">
              One <span className="text-blue-600">Community</span>
            </h2>

            <div className="flex -space-x-4">
              {["A", "S", "R"].map((letter, index) => (
                <div
                  key={letter}
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-4 border-white text-lg font-bold text-white sm:h-20 sm:w-20 sm:text-2xl ${
                    ["bg-blue-600", "bg-indigo-500", "bg-sky-600"][index]
                  }`}
                >
                  {letter}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-12 grid grid-cols-2 gap-8 border-t border-gray-100 pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.label}>
                <div className="mb-3 flex items-center gap-2 text-gray-500">
                  <Icon size={18} />
                  <span className="text-sm font-medium">
                    {stat.label}
                  </span>
                </div>

                <h3 className="text-3xl font-extrabold tracking-tight text-gray-800 sm:text-4xl">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default PlatformHighlights;
