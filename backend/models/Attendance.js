const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentId: String,
  subject: String,
  status: String
});

module.exports = mongoose.model("Attendance", attendanceSchema);