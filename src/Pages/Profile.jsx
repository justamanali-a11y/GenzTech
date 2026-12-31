
import { useState } from "react";

import {
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Globe,
  Pencil,
  Bookmark,
  Trophy,
  CalendarDays,
  Code2,
  User,
  X,
} from "lucide-react";

function Profile() {

  // Profile data
  const [profile, setProfile] = useState({
    name: "Aman Ali",
    role: "BCA Student | Aspiring Full Stack Developer",
    location: "Jaipur, Rajasthan",
    college: "Jaipur National University",
    email: "your.email@example.com",
    phone: "Add your phone number",
    about:
      "I am a BCA student passionate about web development and problem solving. I enjoy building web applications, learning new technologies and participating in hackathons and coding competitions.",
  });

  // Modal open/close state
  const [isEditing, setIsEditing] = useState(false);

  // Temporary form data
  const [formData, setFormData] = useState(profile);

  // Skills
  const skills = [
    "HTML", "CSS", "JavaScript", "React",
    "Tailwind CSS", "Node.js", "Express.js",
    "MongoDB", "C++",
  ];

  // Open edit modal
  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
  };

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save profile changes
  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            My Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your profile and showcase your achievements.
          </p>
        </div>

        {/* Profile Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
              <User size={48} />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900">
                {profile.name}
              </h2>

              <p className="mt-1 text-slate-600">
                {profile.role}
              </p>

              <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  {profile.location}
                </span>

                <span className="flex items-center gap-2">
                  <GraduationCap size={16} />
                  {profile.college}
                </span>
              </div>
            </div>

            {/* Edit Button */}
            <button
              type="button"
              onClick={handleEdit}
              className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Activity Stats */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={<Bookmark size={22} />}
            title="Saved Opportunities"
            value="12"
          />

          <StatCard
            icon={<CalendarDays size={22} />}
            title="Registered Events"
            value="05"
          />

          <StatCard
            icon={<Trophy size={22} />}
            title="Achievements"
            value="03"
          />
        </div>

        {/* Main Content */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* About */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                About Me
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {profile.about}
              </p>
            </section>

            {/* Education */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Education
              </h3>

              <div className="mt-5 flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <GraduationCap size={24} />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    Bachelor of Computer Applications
                  </h4>

                  <p className="mt-1 text-sm text-slate-600">
                    {profile.college}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Undergraduate Student
                  </p>
                </div>
              </div>
            </section>

            {/* Skills */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <Code2 size={20} className="text-indigo-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  Technical Skills
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Section */}
          <div className="space-y-6">

            {/* Contact */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Contact Information
              </h3>

              <div className="mt-5 space-y-5 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-indigo-600" />
                  {profile.email}
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-indigo-600" />
                  {profile.phone}
                </div>
              </div>
            </section>

            {/* Social Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Social Profiles
              </h3>

              <div className="mt-5 space-y-4">
                <SocialLink
                  icon={<Code2 size={19} />}
                  name="GitHub"
                  url="https://github.com/justamanali-a11y"
                />

                <SocialLink
                  icon={<Globe size={19} />}
                  name="LinkedIn"
                  url="https://www.linkedin.com/in/aman-ali-83049b381"
                />

                <SocialLink
                  icon={<Globe size={19} />}
                  name="Portfolio"
                  url="#"
                />
              </div>
            </section>
          </div>
        </div>

        {/* ================= EDIT PROFILE MODAL ================= */}
        {isEditing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

              {/* Modal Header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Edit Profile
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Update your personal information.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Edit Form */}
              <form onSubmit={handleSave} className="space-y-4">

                <FormField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />

                <FormField
                  label="Professional Role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                />

                <FormField
                  label="Location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                />

                <FormField
                  label="College"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                />

                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />

                <FormField
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />

                {/* About Textarea */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    About Me
                  </label>

                  <textarea
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    rows={4}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                {/* Modal Actions */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Save Changes
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ================= REUSABLE FORM FIELD =================

function FormField({ label, name, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

// ================= REUSABLE STAT CARD =================

function StatCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
          {icon}
        </div>

        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-1 text-2xl font-bold text-slate-900">
            {value}
          </h3>
        </div>
      </div>
    </div>
  );
}

// ================= REUSABLE SOCIAL LINK =================

function SocialLink({ icon, name, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3 text-sm font-medium text-slate-600 transition hover:text-indigo-600"
    >
      {icon}
      {name}
    </a>
  );
}

export default Profile;
