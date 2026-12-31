
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { opportunities } from "../data/opportunities";
import RegistrationForm from "../components/RegistrationForm";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  Building2,
  Bookmark,
} from "lucide-react";

function Event() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Registration modal state
  const [showRegistration, setShowRegistration] = useState(false);

  // Find event
  const event = opportunities.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Event Not Found
        </h1>

        <p className="mt-2 text-gray-500">
          The opportunity you are looking for does not exist.
        </p>

        <button
          type="button"
          onClick={() => navigate("/explore")}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
        >
          Back to Explore
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">

      <div className="mx-auto max-w-5xl">

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {event.category}
          </span>

          <h1 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            {event.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-gray-500">
            <Building2 size={18} />
            <span>{event.organizer}</span>
          </div>

          <p className="mt-6 max-w-3xl leading-7 text-gray-600">
            {event.description}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">

            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <CalendarDays className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Deadline</p>
                <p className="font-semibold text-gray-900">
                  {event.deadline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
              <MapPin className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">Mode</p>
                <p className="font-semibold text-gray-900">
                  {event.mode}
                </p>
              </div>
            </div>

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

          <div className="mt-10 flex flex-wrap gap-4">

            {/* Open Registration Modal */}
            <button
              type="button"
              onClick={() => setShowRegistration(true)}
              className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Register Now
            </button>

            <button
              type="button"
              onClick={() => {
                alert("Bookmark functionality coming soon!");
              }}
              className="flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <Bookmark size={18} />
              Save Opportunity
            </button>

          </div>
        </div>
      </div>

      {/* Registration Modal */}
      {showRegistration && (
        <RegistrationForm
          event={event}
          onClose={() => setShowRegistration(false)}
        />
      )}

    </main>
  );
}

export default Event;
