import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FacultyDashboard.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FacultyDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const username = localStorage.getItem('facultyName') || 'Faculty';

  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [newStudent, setNewStudent] = useState({ rollNo: '', name: '', course: '', performance: '', image: null });
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [newAttendance, setNewAttendance] = useState({ name: '', course: '', status: '', image: null });
  const [showAddAttendanceForm, setShowAddAttendanceForm] = useState(false);

  // === Fetch Data ===
  useEffect(() => {
    axios.get('http://localhost:5000/students').then(res => setStudents(res.data)).catch(() => toast.error('Failed to fetch students'));
    axios.get('http://localhost:5000/attendance').then(res => setAttendanceRecords(res.data)).catch(() => toast.error('Failed to fetch attendance'));
  }, []);

  // === Student Handlers ===
  const handleStudentChange = (e) => setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setNewStudent({ ...newStudent, image: e.target.files[0] });

  const handleAddStudent = (e) => {
    e.preventDefault();
    const form = new FormData();
    Object.keys(newStudent).forEach(key => form.append(key, newStudent[key]));

    axios.post('http://localhost:5000/students', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then(res => {
        toast.success('Student Added');
        setStudents([...students, res.data]);
        setNewStudent({ rollNo: '', name: '', course: '', performance: '', image: null });
        setShowAddForm(false);
      }).catch(() => toast.error('Failed to add student'));
  };

  const handleDeleteStudent = (id) => {
    if (!window.confirm('Delete this student?')) return;
    axios.delete(`http://localhost:5000/students/${id}`).then(() => {
      toast.info('Student Deleted');
      setStudents(students.filter(s => s._id !== id));
    }).catch(() => toast.error('Delete Failed'));
  };

  const handleEditStudent = (student) => setEditingStudent(student);

  const handleUpdateStudent = () => {
    if (!editingStudent) return;
    const form = new FormData();
    form.append('rollNo', editingStudent.rollNo);
    form.append('name', editingStudent.name);
    form.append('course', editingStudent.course);
    form.append('performance', editingStudent.performance);
    if (editingStudent.newImage) form.append('image', editingStudent.newImage);

    axios.put(`http://localhost:5000/students/${editingStudent._id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then(res => {
        toast.success('Student Updated');
        setStudents(students.map(s => s._id === editingStudent._id ? res.data : s));
        setEditingStudent(null);
      }).catch(() => toast.error('Update Failed'));
  };

  // === Attendance Handlers ===
  const handleAddAttendance = async () => {
    const form = new FormData();
    Object.keys(newAttendance).forEach(key => form.append(key, newAttendance[key]));
    try {
      const res = await axios.post('http://localhost:5000/attendance', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      setAttendanceRecords([...attendanceRecords, res.data]);
      toast.success('Attendance Added');
      setNewAttendance({ name: '', course: '', status: '', image: null });
      setShowAddAttendanceForm(false);
    } catch {
      toast.error('Failed to add attendance');
    }
  };

  const handleToggleAttendance = async (record) => {
    const updatedStatus = record.status === 'Present' ? 'Absent' : 'Present';
    try {
      const res = await axios.put(`http://localhost:5000/attendance/${record._id}`, { status: updatedStatus });
      setAttendanceRecords(attendanceRecords.map(r => r._id === record._id ? res.data : r));
      toast.info('Status Updated');
    } catch {
      toast.error('Status update failed');
    }
  };

  const handleDeleteAttendance = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await axios.delete(`http://localhost:5000/attendance/${id}`);
      setAttendanceRecords(attendanceRecords.filter(r => r._id !== id));
      toast.info('Attendance Deleted');
    } catch {
      toast.error('Delete Failed');
    }
  };

  // === Render Tabs ===
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="tab-section">
            <h2>Teaching Overview</h2>
            <div className="card-container">
              <div className="card"><h4>📘 Subjects</h4><ul><li>Data Structures</li><li>Web Development</li><li>Cloud Computing</li></ul></div>
              <div className="card"><h4>📊 Stats</h4><p>Students: {students.length}</p><p>Attendance Records: {attendanceRecords.length}</p></div>
            </div>
          </div>
        );

      case 'assignments':
        return (
          <div className="tab-section">
            <h2>Assignments</h2>
            <div className="assignment-card"><strong>Web Development:</strong> Final Project - Due Aug 15</div>
            <div className="assignment-card"><strong>Data Structures:</strong> Linked List Lab - Due Aug 10</div>
          </div>
        );

      case 'attendance':
        return (
          <div className="tab-section">
            <h2>Attendance Records</h2>
            <table className="info-table">
              <thead>
                <tr><th>Image</th><th>Name</th><th>Date</th><th>Course</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {attendanceRecords.map(r => (
                  <tr key={r._id}>
                    <td>{r.image ? <img src={`http://localhost:5000/uploads/${r.image}`} alt="att" style={{ width: '40px', borderRadius: '50%' }} /> : 'N/A'}</td>
                    <td>{r.name}</td>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td>{r.course}</td>
                    <td><span className={`status ${r.status.toLowerCase()}`}>{r.status}</span></td>
                    <td>
                      <button className="edit-button" onClick={() => handleToggleAttendance(r)}>Toggle</button>
                      <button className="delete-button" onClick={() => handleDeleteAttendance(r._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className={`add-button${showAddAttendanceForm ? ' cancel-button' : ''}`} onClick={() => setShowAddAttendanceForm(!showAddAttendanceForm)}>
              {showAddAttendanceForm ? 'Cancel' : 'Add Attendance'}
            </button>

            {showAddAttendanceForm && (
              <div className="add-student-form">
                <h3 style={{ color: 'white' }}>Add Attendance</h3>
                <input type="text" placeholder="Student Name" value={newAttendance.name} onChange={(e) => setNewAttendance({ ...newAttendance, name: e.target.value })} />
                <input type="text" placeholder="Course" value={newAttendance.course} onChange={(e) => setNewAttendance({ ...newAttendance, course: e.target.value })} />
                <select value={newAttendance.status} onChange={(e) => setNewAttendance({ ...newAttendance, status: e.target.value })}>
                  <option value="">--Select Status--</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
                <input type="file" onChange={(e) => setNewAttendance({ ...newAttendance, image: e.target.files[0] })} />
                <button className="add-button" onClick={handleAddAttendance}>Submit Attendance</button>
              </div>
            )}
          </div>
        );

      case 'students':
        return (
          <div className="tab-section">
            <h2>Students List</h2>
            <button className={`add-button${showAddForm ? ' cancel-button' : ''}`} onClick={() => setShowAddForm(!showAddForm)}>
              {showAddForm ? 'Cancel' : 'Add Student'}
            </button>

            {showAddForm && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <form className="add-student-form" onSubmit={handleAddStudent} style={{ minWidth: 320 }}>
                  <input name="rollNo" placeholder="Roll No" value={newStudent.rollNo} onChange={handleStudentChange} required />
                  <input name="name" placeholder="Name" value={newStudent.name} onChange={handleStudentChange} required />
                  <input name="course" placeholder="Course" value={newStudent.course} onChange={handleStudentChange} required />
                  <input name="performance" placeholder="Performance" value={newStudent.performance} onChange={handleStudentChange} required />
                  <input type="file" name="image" onChange={handleFileChange} />
                  <button type="submit" className="add-button">Add</button>
                </form>
              </div>
            )}

            <table className="info-table">
              <thead><tr><th>Image</th><th>Roll No</th><th>Name</th><th>Course</th><th>Performance</th><th>Actions</th></tr></thead>
              <tbody>
                {students.map(s => (
                  <tr key={s._id}>
                    <td>{s.image ? <img src={`http://localhost:5000/uploads/${s.image}`} alt="student" style={{ width: '40px', borderRadius: '50%' }} /> : 'N/A'}</td>
                    <td>{s.rollNo}</td>
                    <td>{s.name}</td>
                    <td>{s.course}</td>
                    <td>{s.performance}</td>
                    <td>
                      <button className="edit-button" onClick={() => handleEditStudent(s)}>Edit</button>
                      <button className="delete-button" onClick={() => handleDeleteStudent(s._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* === Edit Student Form === */}
            {editingStudent && (
              <div className="add-student-form">
                <h3 style={{ color: 'white' }}>Edit Student</h3>
                <input name="rollNo" placeholder="Roll No" value={editingStudent.rollNo} onChange={e => setEditingStudent({ ...editingStudent, rollNo: e.target.value })} />
                <input name="name" placeholder="Name" value={editingStudent.name} onChange={e => setEditingStudent({ ...editingStudent, name: e.target.value })} />
                <input name="course" placeholder="Course" value={editingStudent.course} onChange={e => setEditingStudent({ ...editingStudent, course: e.target.value })} />
                <input name="performance" placeholder="Performance" value={editingStudent.performance} onChange={e => setEditingStudent({ ...editingStudent, performance: e.target.value })} />
                <input type="file" name="image" onChange={e => setEditingStudent({ ...editingStudent, newImage: e.target.files[0] })} />
                <button className="update" onClick={handleUpdateStudent}>Update</button>
                <button className="add-button" onClick={() => setEditingStudent(null)}>Cancel</button>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="faculty-dashboard">
      <ToastContainer position="top-right" autoClose={2000} />

      {/* === Sidebar === */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Faculty Panel</h2>
        <ul>
          <li className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>📊 Overview</li>
          <li className={activeTab === 'attendance' ? 'active' : ''} onClick={() => setActiveTab('attendance')}>🗒 Attendance</li>
          <li className={activeTab === 'assignments' ? 'active' : ''} onClick={() => setActiveTab('assignments')}>📝 Assignments</li>
          <li className={activeTab === 'students' ? 'active' : ''} onClick={() => setActiveTab('students')}>👥 Students</li>
        </ul>
        <button className="logout" onClick={() => { localStorage.removeItem('facultyName'); window.location.href = '/'; }}>🚪 Logout</button>
      </aside>

      {/* === Main Content === */}
      <main className="main-content">
        {/* ✅ Welcome Banner (now always visible) */}
        <header className="dashboard-header">
          <h1>Welcome, <span className="username">{username}</span></h1>
          <p>Manage Attendance, Assignments & Students here.</p>
        </header>

        {/* ✅ Tab Content */}
        {renderTabContent()}
      </main>
    </div>
  );
};

export default FacultyDashboard;
