const express = require('express');
const multer = require('multer');
const Student = require('../models/studentModel');

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// GET Students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// ADD Student
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { rollNo, name, course, performance } = req.body;
    if (!rollNo || !name || !course) {
      return res.status(400).json({ error: 'Roll No, name, and course are required' });
    }
    const student = new Student({
      rollNo,
      name,
      course,
      performance: performance || '',
      image: req.file ? req.file.filename : ''
    });
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add student' });
  }
});

// UPDATE Student
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const data = {
      rollNo: req.body.rollNo,
      name: req.body.name,
      course: req.body.course,
      performance: req.body.performance || ''
    };
    if (req.file) data.image = req.file.filename;
    const updated = await Student.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ error: 'Student not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update student' });
  }
});

// DELETE Student
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

module.exports = router;
