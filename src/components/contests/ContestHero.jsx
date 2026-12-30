
import { Trophy, Code2 } from "lucide-react";

// Hero section for the Coding Contests page
function ContestHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">

      <div className="relative z-10 max-w-2xl">

        {/* Category badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium">
          <Trophy size={16} />
          CODING COMPETITIONS
        </div>

        {/* Main heading */}
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
          Discover Coding
          <span className="block text-cyan-200">
            Contests & Challenges.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
          Challenge yourself, compete with developers worldwide,
          and improve your problem-solving skills.
        </p>

        {/* Supported coding platforms */}
        <div className="mt-7 flex flex-wrap items-center gap-2 text-sm text-white/80">
          <Code2 size={17} />
          <span>Codeforces</span>
          <span>·</span>
          <span>LeetCode</span>
          <span>·</span>
          <span>CodeChef</span>
          <span>·</span>
          <span>AtCoder</span>
        </div>

      </div>

      {/* Decorative background circles */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10" />

      <div className="pointer-events-none absolute -bottom-32 right-32 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

    </section>
  );
}

export default ContestHero;
