import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeDetail from "./pages/ResumeDetail";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  function handleAuthed(newToken, user) {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(user));
    setToken(newToken);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
  }

  const isAuthed = Boolean(token);

  return (
    <>
      <Navbar isAuthed={isAuthed} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login onAuthed={handleAuthed} />} />
        <Route path="/register" element={<Register onAuthed={handleAuthed} />} />
        <Route
          path="/dashboard"
          element={isAuthed ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/resumes/:id"
          element={isAuthed ? <ResumeDetail /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}
