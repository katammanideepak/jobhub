

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";
import Interview from "./pages/Interview";
import JobDetails from "./pages/JobDetails";
import Jobs from "./pages/Jobs";
import SavedJobs from "./pages/SavedJobs";
import Layout from "./pages/Layout";

import ProtectedRoute from "./components/ProtectedRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Layout user={user} setUser={setUser} />}>
          {/* Public pages */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobdetails" element={<JobDetails />} />

          {/* Protected pages */}
          <Route element={<ProtectedRoute />}>
            <Route path="/applications" element={<Applications />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/savedjobs" element={<SavedJobs />} />
          </Route>
        </Route>
      </Routes>

      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;