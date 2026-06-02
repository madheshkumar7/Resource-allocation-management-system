const Attendance = require("../models/Attendance");
const Marks = require("../models/Marks");

// View Attendance
exports.getAttendance = async (req, res) => {
  const data = await Attendance.find({ studentId: req.params.id });
  res.json(data);
};

// View Marks
exports.getMarks = async (req, res) => {
  const data = await Marks.find({ studentId: req.params.id });
  res.json(data);
};