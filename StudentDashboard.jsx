import React, { useState } from 'react';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('academic');
  const username = localStorage.getItem('username') || 'Student';

  const [showTips, setShowTips] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const studyTips = [
    "📚 Review your notes within 24 hours after class.",
    "🎯 Set small, achievable study goals daily.",
    "💡 Use the Pomodoro technique: 25 mins focus, 5 mins break.",
    "🤝 Study with friends or form a group.",
    "🧘‍♂ Take breaks and avoid burnout with mindfulness or light exercise.",
    "🛌 Get at least 7-8 hours of sleep regularly."
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'academic':
        return (
          <div className="tab-section">
            <h2>Your Academic Progress</h2>
            <div className="card-container">
              <div className="card">
                <p><strong>GPA:</strong> <span className="gpa">3.80</span></p>
                <p><strong>Credits Completed:</strong> <span className="credits">60</span></p>
              </div>
              <div className="card">
                <p><strong>Course Grades</strong></p>
                <ul>
                  <li>Intro to Programming: A (Fall 2024)</li>
                  <li>Calculus I: B+ (Fall 2024)</li>
                  <li>Data Structures: A- (Spring 2025)</li>
                </ul>

                {!showTips ? (
                  <button className="tips-button" onClick={() => setShowTips(true)}>✨ Get Study Tips</button>
                ) : (
                  <div className="tips-list">
                    <h4>📖 Study Tips</h4>
                    <ul>{studyTips.map((tip, i) => <li key={i}>{tip}</li>)}</ul>
                    <button className="tips-button" onClick={() => setShowTips(false)}>❌ Hide Tips</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'attendance':
        return (
          <div className="tab-section">
            <h2>Your Attendance Records</h2>
            <table className="info-table">
              <thead><tr><th>COURSE</th><th>DATE</th><th>STATUS</th></tr></thead>
              <tbody>
                <tr><td>Intro to Programming</td><td>2025-07-01</td><td><span className="status present">Present</span></td></tr>
                <tr><td>Intro to Programming</td><td>2025-07-03</td><td><span className="status absent">Absent</span></td></tr>
                <tr><td>Data Structures</td><td>2025-07-02</td><td><span className="status present">Present</span></td></tr>
              </tbody>
            </table>
          </div>
        );

      case 'exam':
        return (
          <div className="tab-section">
            <h2>Upcoming Exam Schedule</h2>
            <table className="info-table">
              <thead><tr><th>COURSE</th><th>DATE</th><th>TIME</th><th>ROOM</th></tr></thead>
              <tbody>
                <tr><td>Data Structures</td><td>2025-08-10</td><td>9:00 AM</td><td>A-201</td></tr>
                <tr><td>Calculus II</td><td>2025-08-12</td><td>2:00 PM</td><td>B-105</td></tr>
              </tbody>
            </table>
          </div>
        );

      case 'notifications':
        return (
          <div className="tab-section">
            <h2>Notifications</h2>
            <div className="notification-card"><p><strong>New event:</strong> Annual College Fest on Oct 5th!</p><span className="notification-date">Event - 2025-07-05</span></div>
            <div className="notification-card"><p>Your Data Structures assignment grade has been posted.</p><span className="notification-date">Grade - 2025-07-03</span></div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="student-dashboard-wrapper">
      {/* Feedback messages */}
      {error && <div className="student-error" role="alert">{error}</div>}
      {success && <div className="student-success" role="status">{success}</div>}
      <div className="student-dashboard">
        {/* ✅ Sidebar */}
        <aside className="sidebar">
          <h2 className="sidebar-title">Student Panel</h2>
          <ul>
            <li className={activeTab === 'academic' ? 'active' : ''} onClick={() => setActiveTab('academic')}>🎓 Academic</li>
            <li className={activeTab === 'attendance' ? 'active' : ''} onClick={() => setActiveTab('attendance')}>🗒 Attendance</li>
            <li className={activeTab === 'exam' ? 'active' : ''} onClick={() => setActiveTab('exam')}>📝 Exams</li>
            <li className={activeTab === 'notifications' ? 'active' : ''} onClick={() => setActiveTab('notifications')}>🔔 Notifications</li>
          </ul>
          <button className="logout" onClick={() => { localStorage.removeItem('username'); window.location.href = '/'; }}>🚪 Logout</button>
        </aside>

        {/* ✅ Main Content */}
        <main className="main-content">
          {/* ✅ Same Welcome Banner Style as Faculty */}
          <div className="welcome-banner">
            <h2>Welcome, {username}</h2>
            <p>Track your academic progress, attendance, and upcoming events.</p>
          </div>

          {/* ✅ Tab Content */}
          <div className="tab-content">{renderTabContent()}</div>
        </main>
      </div>
    </div>
  );
}

export default StudentDashboard;
