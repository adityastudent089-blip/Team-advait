import React from 'react'
import './StudentDashboard.css'

function StudentDashboard({ savedCount = 0, registeredCount = 0, onBack }) {
  return (
    <div className="student-dashboard">

      <header className="dashboard-header">
        <h1>Student Dashboard</h1>
        <button onClick={onBack}>Back to Home</button>
      </header>

      <section className="dashboard-welcome">
        <h2>Welcome Back, Student! 👋</h2>
        <p>Manage your campus activities in one place.</p>
      </section>

      <section className="dashboard-stats">

        <div className="stat-card">
          <h3>Registered Events</h3>
          <h2>{registeredCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Favourite Events</h3>
          <h2>{savedCount}</h2>
        </div>

      </section>

      <section className="dashboard-profile">
        <h2>My Profile</h2>
        <p><strong>Name:</strong> Student</p>
        <p><strong>Role:</strong> Student</p>
        <p><strong>Platform:</strong> SLIETGATHERIFY</p>
      </section>

    </div>
  )
}

export default StudentDashboard