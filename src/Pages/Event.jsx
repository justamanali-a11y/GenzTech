
import { useParams, useNavigate } from "react-router-dom";
import { opportunities } from "../data/opportunities";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  Building2,
  Bookmark,
} from "lucide-react";

// Demo event data
// Future mein yahan API ya database se data aayega.
function Event() {
  // URL se event ki ID receive karna
  const { id } = useParams();

  // Back button ke liye navigation
  const navigate = useNavigate();

  // ID ke according correct event find karna
 // Find event from common opportunities data
const event = opportunities.find(
  (item) => item.id === Number(id)
);

  // Agar event ID nahi milti
  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Event Not Found
        </h1>

        <p className="mt-2 text-gray-500">
          The opportunity you are looking for does not exist.
        </p>

        <button
          onClick={() => navigate("/explore")}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Back to Explore
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">

      {/* Main container - Change max width here */}
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <button
          onClick={() => navigate("/explore")}
          className="mb-8 flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </button>

        {/* Event Header Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">

          {/* Event Category */}
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {event.category}
          </span>

          {/* Event Title - Change font size here */}
          <h1 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            {event.title}
          </h1>

          {/* Organizer Name */}
          <div className="mt-4 flex items-center gap-2 text-gray-500">
            <Building2 size={18} />
            <span>{event.organizer}</span>
          </div>

          {/* Event Description */}
          <p className="mt-6 max-w-3xl leading-7 text-gray-600">
            {event.description}
          </p>

          {/* Event Information Grid */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">

            {/* Deadline */}
            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <CalendarDays className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Deadline</p>
                <p className="font-semibold text-gray-900">
                  {event.deadline}
                </p>
              </div>
            </div>

            {/* Mode */}
            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <MapPin className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Mode</p>
                <p className="font-semibold text-gray-900">
                  {event.mode}
                </p>
              </div>
            </div>

            {/* Eligibility */}
            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <Users className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Eligibility</p>
                <p className="font-semibold text-gray-900">
                  {event.eligibility}
                </p>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            {/* Registration button - Add actual registration URL later */}
            <button
              type="button"
              className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Register Now
            </button>

            {/* Bookmark button - UI only for now */}
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <Bookmark size={18} />
              Save Opportunity
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}

export default Event;
