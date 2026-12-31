
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Loader from "./components/Loader";
import { Toaster } from "react-hot-toast";

import Home from "./Pages/Home";
import ExplorePage from "./Pages/Explorepage";
import Event from "./Pages/Event";
import Contests from "./Pages/Contests";
import Hackathons from "./Pages/Hackathons";
import Workshops from "./Pages/Workshops";
import Courses from "./Pages/Courses";
import Profile from "./Pages/Profile";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {/* Toast Notifications */}
      <Toaster position="top-right" />

      {/* Application Layout */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:id" element={<Event />} />
          <Route path="/contests" element={<Contests />} />
          <Route path="/hackathons" element={<Hackathons />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
