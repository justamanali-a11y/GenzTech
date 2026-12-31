
import { useState } from "react";
import { X, Plus, Users, UserRound } from "lucide-react";
import toast from "react-hot-toast";

function RegistrationForm({ event, onClose }) {
  const [registrationType, setRegistrationType] = useState("individual");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    teamName: "",
    members: [{ name: "", email: "" }],
  });

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle team member changes
  const handleMemberChange = (index, field, value) => {
    const updatedMembers = [...formData.members];

    updatedMembers[index][field] = value;

    setFormData((prev) => ({
      ...prev,
      members: updatedMembers,
    }));
  };

  // Add new team member
  const addMember = () => {
    if (formData.members.length >= 5) {
      return toast.error("Maximum 5 members allowed in this demo.");
    }

    setFormData((prev) => ({
      ...prev,
      members: [...prev.members, { name: "", email: "" }],
    }));
  };

  // Remove team member
  const removeMember = (index) => {
    setFormData((prev) => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }));
  };

  // Submit registration
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.college.trim()
    ) {
      return toast.error("Please fill all required fields.");
    }

    if (
      registrationType === "team" &&
      (!formData.teamName.trim() ||
        formData.members.some(
          (member) => !member.name.trim() || !member.email.trim()
        ))
    ) {
      return toast.error("Please complete all team details.");
    }

    const registration = {
      id: Date.now(),
      eventId: event?.id,
      eventName: event?.title || event?.name,
      registrationType,
      ...formData,
      registeredAt: new Date().toISOString(),
      status: "Confirmed",
    };

    const existingRegistrations = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    existingRegistrations.push(registration);

    localStorage.setItem(
      "registrations",
      JSON.stringify(existingRegistrations)
    );

    toast.success("Registration successful!");

    onClose();
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">

      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Event Registration
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {event?.title || event?.name || "Register for this event"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-5">

          {/* Registration Type */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-800">
              Registration Type
            </label>

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() => setRegistrationType("individual")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition ${
                  registrationType === "individual"
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <UserRound size={18} />
                Individual
              </button>

              <button
                type="button"
                onClick={() => setRegistrationType("team")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition ${
                  registrationType === "team"
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <Users size={18} />
                Team
              </button>

            </div>
          </div>

          {/* Personal Details */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900">
              Personal Details
            </h3>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name *"
              className={inputClass}
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address *"
              className={inputClass}
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number *"
              className={inputClass}
            />

            <input
              name="college"
              value={formData.college}
              onChange={handleChange}
              placeholder="College / University *"
              className={inputClass}
            />
          </div>

          {/* Team Details */}
          {registrationType === "team" && (
            <div className="space-y-4 rounded-xl border border-blue-100 bg-blue-50/50 p-4">

              <h3 className="font-bold text-gray-900">
                Team Details
              </h3>

              <input
                name="teamName"
                value={formData.teamName}
                onChange={handleChange}
                placeholder="Team Name *"
                className={inputClass}
              />

              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-800">
                  Team Members
                </p>

                <span className="text-xs text-gray-500">
                  Maximum 5 members in this demo
                </span>
              </div>

              {formData.members.map((member, index) => (
                <div key={index} className="space-y-3 rounded-xl border bg-white p-3">

                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-700">
                      Member {index + 1}
                    </p>

                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => removeMember(index)}
                        className="text-red-500"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>

                  <input
                    value={member.name}
                    onChange={(e) =>
                      handleMemberChange(index, "name", e.target.value)
                    }
                    placeholder="Member Name *"
                    className={inputClass}
                  />

                  <input
                    type="email"
                    value={member.email}
                    onChange={(e) =>
                      handleMemberChange(index, "email", e.target.value)
                    }
                    placeholder="Member Email *"
                    className={inputClass}
                  />

                </div>
              ))}

              <button
                type="button"
                onClick={addMember}
                className="flex items-center gap-2 text-sm font-semibold text-blue-600"
              >
                <Plus size={17} />
                Add Team Member
              </button>

            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Complete Registration
          </button>

          <p className="text-center text-xs text-gray-400">
            Demo registration. Your details are saved in this browser only.
          </p>

        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
