const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  course: { type: String, required: true },
  performance: { type: String, default: '' },
  image: { type: String, default: '' }
});

module.exports = mongoose.model('Student', studentSchema);
