
import { useMemo, useState } from "react";

import { courses } from "../services/course";
import {
  Search,
  Star,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const categories = [
  "All",
  "Web Development",
  "Programming",
  "DSA",
  "Computer Science",
  "AI & ML",
  "Database",
  "Backend",
];

function Courses() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Search and category filtering
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.instructor.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        course.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 px-5 md:px-10 py-10">

      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-r from-indigo-100 via-purple-100 to-blue-100 p-8 md:p-12 mb-10 relative overflow-hidden">

        <div className="relative z-10 max-w-2xl">

          <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-indigo-600 font-semibold text-sm">
            <GraduationCap size={18} />
            Learn for Free
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-5">
            Explore Computer Science
            <span className="text-indigo-600"> Courses</span>
          </h1>

          <p className="text-slate-600 mt-4 text-lg">
            Learn programming, master DSA and build
            your future in technology.
          </p>

        </div>

        <BookOpen
          size={130}
          className="absolute right-10 bottom-5 text-indigo-300 opacity-50"
        />

      </section>

      {/* Search */}
      <div className="relative max-w-xl mb-7">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search programming courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-400"
        />

      </div>

      {/* Category Filters */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-7">

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition ${
              activeCategory === category
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-400"
            }`}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Course Heading */}
      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold text-slate-900">
          Explore Courses
        </h2>

        <span className="text-sm text-gray-500">
          {filteredCourses.length} Courses
        </span>

      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {filteredCourses.map((course) => (

          <div
            key={course.id}
            className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >

            {/* Image */}
            <div className="relative h-48 overflow-hidden">

              <img
                src={course.image}
                alt={course.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              <span className="absolute top-3 left-3 bg-white text-indigo-600 px-3 py-1 rounded-full text-xs font-bold">
                FREE
              </span>

            </div>

            {/* Details */}
            <div className="p-5">

              <span className="text-xs font-semibold text-indigo-600">
                {course.category}
              </span>

              <h3 className="text-lg font-bold text-slate-800 mt-2 line-clamp-2 min-h-14">
                {course.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                By {course.instructor}
              </p>

              <div className="flex items-center justify-between mt-4 text-sm">

                <span className="flex items-center gap-1 text-gray-700">
                  <Star
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  {course.rating}
                </span>

                <span className="text-gray-500">
                  {course.duration}
                </span>

              </div>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">

                <span className="text-xs text-gray-500">
                  {course.level}
                </span>

                <a
                  href={course.courseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-indigo-600 font-semibold text-sm hover:text-indigo-800"
                >
                  View Course
                  <ArrowUpRight size={17} />
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-16">
          <BookOpen size={45} className="mx-auto text-gray-300 mb-3" />
          <h3 className="text-xl font-semibold text-gray-700">
            No courses found
          </h3>
          <p className="text-gray-500 mt-2">
            Try searching another course.
          </p>
        </div>
      )}

    </div>
  );
}

export default Courses;
