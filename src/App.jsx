import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import ExplorePage from "./Pages/Explorepage";
import Event from "./Pages/Event";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/explore/:id" element={<Event />} />
      </Routes>
    </Layout>
  );
}

export default App;