
import { useState } from "react";

import bugsData from "./data/bugs";

import DashboardSummary from "./components/DashboardSummary";
import BugList from "./components/BugList";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredBugs = bugsData.filter((bug) => {

    const matchesSearch = bug.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPriority =
      priority === "All" || bug.priority === priority;

    const matchesStatus =
      status === "All" || bug.status === status;

    return matchesSearch && matchesPriority && matchesStatus;

  });

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">BugTrack</h2>

        <nav>
          <a className="active" href="#dashboard">▦ Dashboard</a>
          <a href="#bugs">🐞 Bug Reports</a>
          <a href="#projects">📁 Projects</a>
          <a href="#developers">👥 Developers</a>
        </nav>

        <div className="sidebar-bottom">
          <p>IT Management System</p>
          <small>Version 1.0</small>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="top-header">
          <div>
            <h1>Bug Tracking Dashboard</h1>
            <p>Manage projects and track reported issues.</p>
          </div>

          <div className="admin-profile">
            <span className="admin-avatar">A</span>
            <div>
              <strong>Admin</strong>
              <small>Project Manager</small>
            </div>
          </div>
        </header>

        {/* Dashboard Summary */}
        <section id="dashboard">
          <h2 className="section-title">Dashboard Overview</h2>

          <DashboardSummary bugs={bugsData} />
        </section>

        {/* Search and Filters */}
        <section id="bugs" className="issues-section">

          <div className="section-heading">
            <div>
              <h2>Reported Bugs</h2>
              <p>View and manage all reported issues.</p>
            </div>

            <span className="issue-count">
              {filteredBugs.length} Issues
            </span>
          </div>

          <div className="filter-container">

            <input
              type="text"
              placeholder="Search bugs by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

          </div>

          {/* Bug Cards */}
          <BugList bugs={filteredBugs} />

        </section>

      </main>

    </div>
  );
}

export default App;
