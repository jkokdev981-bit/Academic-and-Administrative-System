const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  course: { type: String, required: true },
  status: { type: String, enum: ['Present', 'Absent'], required: true },
  date: { type: Date, default: Date.now },
  image: { type: String, default: '' }
});

module.exports = mongoose.model('Attendance', attendanceSchema);
