import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Profile from "./components/Profile";
import Focus from "./components/Focus";
import Productivity from "./components/Productivity";
import Goals from "./components/Goals";

import Checklist from "./components/Checklist";
import QuickNote from "./components/QuickNote";
import WeeklyProgress from "./components/WeeklyProgress";

import "./App.css";

function DashboardPage() {

  return (

    <>
      <div className="top-section">
        <Profile />
        <Focus />
        <Productivity />
      </div>
      <div className="bottom-layout">
        <Checklist />
        <div className="right-column">
          <QuickNote />
          <WeeklyProgress />
        </div>
      </div>
    </>
  );
}

function App() {

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="page-content">
          <Routes>
            <Route
              path="/"
              element={<DashboardPage />}
            />
            <Route
              path="/tasks"
              element={<Checklist />}
            />
            <Route
              path="/calendar"
              element={<WeeklyProgress />}
            />
            <Route
              path="/goals"
              element={<Goals />}
            />
            <Route
              path="/analytics"
              element={<Focus />}
            />
            <Route
              path="/notes"
              element={<QuickNote />}
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;