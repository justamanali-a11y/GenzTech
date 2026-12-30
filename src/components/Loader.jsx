
import { Sparkles, Code2, Trophy, Rocket } from "lucide-react";

function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#f8faff]">

      {/* Background Effects */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-[100px]" />

      {/* Decorative Circles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-[15%] top-[20%] h-3 w-3 rounded-full bg-blue-500 animate-pulse" />
        <div className="absolute right-[20%] top-[25%] h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
        <div className="absolute bottom-[25%] left-[25%] h-2 w-2 rounded-full bg-blue-400 animate-ping" />
        <div className="absolute bottom-[20%] right-[15%] h-3 w-3 rounded-full bg-indigo-400 animate-pulse" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">

        {/* Floating Logo */}
        <div className="relative mb-8">

          <div className="absolute inset-0 scale-150 rounded-3xl bg-blue-500/20 blur-2xl animate-pulse" />

          <div className="relative flex h-24 w-24 animate-bounce items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-500 to-indigo-700 text-white shadow-2xl shadow-blue-300/60">
            <Sparkles size={43} strokeWidth={1.8} />
          </div>

          <div className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#f8faff] bg-white text-blue-600 shadow-md">
            <Code2 size={17} />
          </div>

          <div className="absolute -bottom-3 -left-3 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#f8faff] bg-white text-indigo-600 shadow-md">
            <Trophy size={17} />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-5xl font-black tracking-tight text-gray-900">
          Genz<span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Tech</span>
        </h1>

        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
          Discover. Compete. Grow.
        </p>

        <p className="mt-5 max-w-xs text-sm leading-6 text-gray-500">
          Your next opportunity starts here.
          Get ready to explore, learn and achieve more.
        </p>

        {/* Loading Progress */}
        <div className="mt-10 w-full max-w-[260px]">

          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-gray-500">
            <span className="flex items-center gap-2">
              <Rocket size={14} className="text-blue-600" />
              Preparing GenzTech
            </span>
            <span className="animate-pulse text-blue-600">Loading...</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-blue-100">
            <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600" />
          </div>

        </div>

        {/* Bottom Text */}
        <p className="mt-12 text-[11px] font-medium tracking-widest text-gray-400">
          MADE FOR THE NEXT GENERATION
        </p>

      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

    </div>
  );
}

export default Loader;
