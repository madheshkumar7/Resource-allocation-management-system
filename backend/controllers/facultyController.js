const Attendance = require("../models/Attendance");
const Marks = require("../models/Marks");

// Mark Attendance
exports.markAttendance = async (req, res) => {
  const attendance = new Attendance(req.body);
  await attendance.save();
  res.json({ msg: "Attendance marked" });
};

// Upload Marks
exports.uploadMarks = async (req, res) => {
  const marks = new Marks(req.body);
  await marks.save();
  res.json({ msg: "Marks uploaded" });
};