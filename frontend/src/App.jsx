import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Blogs from "./pages/Blogs";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import BlogDetails from "./pages/BlogDetails";
import Predict from "./pages/Predict";
import History from "./components/History";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

function App() {

  return (

    <div className="bg-[#02140f] min-h-screen">

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/blogs"
          element={<Blogs />}
        />

        <Route
          path="/blogs/:slug"
          element={<BlogDetails />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/events"
          element={<Events />}
        />

        <Route
          path="/predict"
          element={<Predict />}
        />

        <Route
          path="/history"
          element={<History />}
        />

      </Routes>

      <Footer />

    </div>
  );
}

export default App;