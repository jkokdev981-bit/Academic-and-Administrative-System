const express = require('express');
const multer = require('multer');
const Attendance = require('../models/attendanceModel');

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// GET Attendance
router.get('/', async (req, res) => {
  try {
    const records = await Attendance.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch attendance records' });
  }
});

// ADD Attendance
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, course, status } = req.body;
    if (!name || !course || !status) {
      return res.status(400).json({ error: 'Name, course, and status are required' });
    }
    const attendance = new Attendance({
      name,
      course,
      status,
      image: req.file ? req.file.filename : ''
    });
    await attendance.save();
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add attendance' });
  }
});

// UPDATE Attendance Status
router.put('/:id', async (req, res) => {
  try {
    const updated = await Attendance.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Attendance not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update attendance' });
  }
});

// DELETE Attendance
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Attendance.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Attendance not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete attendance' });
  }
});

module.exports = router;
