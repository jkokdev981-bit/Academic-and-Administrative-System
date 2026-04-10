import React, { useState } from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('students');
  const adminName = localStorage.getItem('adminName') || 'Admin';

  const [students, setStudents] = useState([
    { id: 1, name: 'Nilesh Mistry', email: 'nileshmistry3011@example.com', course: 'BCA' },
    { id: 2, name: 'Ayush Mullick', email: 'ayushmullick294@example.com', course: 'BCA' }
  ]);

  const [faculties, setFaculties] = useState([
    { id: 1, name: 'Dr. Emily White', email: 'emily@example.com', department: 'Computer Science' },
    { id: 2, name: 'Prof. David Green', email: 'david@example.com', department: 'Electrical Engineering' }
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: 'Annual Sports Day', date: '2025-08-15', location: 'College Ground' },
    { id: 2, title: 'Tech Fest 2025', date: '2025-09-20', location: 'Auditorium' }
  ]);

  const [formData, setFormData] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleChange = (field, value) => setFormData({ ...formData, [field]: value });

  const handleAddOrUpdate = () => {
    const data = activeTab === 'students' ? students : activeTab === 'faculties' ? faculties : events;
    const setData = activeTab === 'students' ? setStudents : activeTab === 'faculties' ? setFaculties : setEvents;

    if (editingIndex !== null) {
      const updated = [...data];
      updated[editingIndex] = { ...updated[editingIndex], ...formData };
      setData(updated);
      setEditingIndex(null);
    } else {
      setData([...data, { id: data.length + 1, ...formData }]);
    }
    setFormData({});
    setShowForm(false);
  };

  const handleEdit = (index) => {
    const data = activeTab === 'students' ? students : activeTab === 'faculties' ? faculties : events;
    setFormData(data[index]);
    setEditingIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    const data = activeTab === 'students' ? students : activeTab === 'faculties' ? faculties : events;
    const setData = activeTab === 'students' ? setStudents : activeTab === 'faculties' ? setFaculties : setEvents;
    const updated = [...data];
    updated.splice(index, 1);
    setData(updated);
  };

  return (
    <div className="admin-dashboard">
      <aside className="sidebar">
        <h2 className="sidebar-title">Admin Panel</h2>
        <ul>
          <li className={activeTab === 'students' ? 'active' : ''} onClick={() => setActiveTab('students')}>🎓 Students</li>
          <li className={activeTab === 'faculties' ? 'active' : ''} onClick={() => setActiveTab('faculties')}>👩‍🏫 Faculties</li>
          <li className={activeTab === 'events' ? 'active' : ''} onClick={() => setActiveTab('events')}>📅 Events</li>
        </ul>
        <button className="logout" onClick={() => { localStorage.removeItem('adminName'); window.location.href = '/'; }}>🚪 Logout</button>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <h1>Welcome, {adminName}</h1>
          <p>Manage Students, Faculties, and Events efficiently.</p>
        </header>

        <div style={{ marginBottom: '16px' }}>
          <button
            className={`add-button${showForm ? ' cancel-button' : ''}`}
            onClick={() => {
              setShowForm(prev => !prev);
              setFormData({});
              setEditingIndex(null);
            }}
          >
            {showForm ? 'Cancel' : 'Add'}
          </button>
        </div>

        {(showForm || editingIndex !== null) && (
          <div className="form-row">
            {activeTab === 'students' && (
              <>
                <input type="text" placeholder="Name" value={formData.name || ''} onChange={(e) => handleChange('name', e.target.value)} />
                <input type="email" placeholder="Email" value={formData.email || ''} onChange={(e) => handleChange('email', e.target.value)} />
                <input type="text" placeholder="Course" value={formData.course || ''} onChange={(e) => handleChange('course', e.target.value)} />
              </>
            )}
            {activeTab === 'faculties' && (
              <>
                <input type="text" placeholder="Name" value={formData.name || ''} onChange={(e) => handleChange('name', e.target.value)} />
                <input type="email" placeholder="Email" value={formData.email || ''} onChange={(e) => handleChange('email', e.target.value)} />
                <input type="text" placeholder="Department" value={formData.department || ''} onChange={(e) => handleChange('department', e.target.value)} />
              </>
            )}
            {activeTab === 'events' && (
              <>
                <input type="text" placeholder="Title" value={formData.title || ''} onChange={(e) => handleChange('title', e.target.value)} />
                <input type="date" value={formData.date || ''} onChange={(e) => handleChange('date', e.target.value)} />
                <input type="text" placeholder="Location" value={formData.location || ''} onChange={(e) => handleChange('location', e.target.value)} />
              </>
            )}
            <button onClick={handleAddOrUpdate}>{editingIndex !== null ? 'Update' : 'Add'}</button>
          </div>
        )}

        <table className="info-table">
          <thead>
            <tr>
              {activeTab === 'students' && (
                <>
                  <th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Actions</th>
                </>
              )}
              {activeTab === 'faculties' && (
                <>
                  <th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Actions</th>
                </>
              )}
              {activeTab === 'events' && (
                <>
                  <th>ID</th><th>Title</th><th>Date</th><th>Location</th><th>Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(activeTab === 'students' ? students : activeTab === 'faculties' ? faculties : events).map((item, index) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                {Object.entries(item).map(([key, value]) => key !== 'id' && <td key={key}>{value}</td>)}
                <td>
                  <button className="edit-button" onClick={() => handleEdit(index)}>Edit</button>
                  <button className="delete-button" onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default AdminDashboard;
