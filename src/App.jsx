import React from "react";
import { Routes, Route } from "react-router-dom"; // ✅ no BrowserRouter here
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";
import Help from "./pages/Help";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-event" element={<AddEvent />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </>
  );
}

export default App;
