const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  studentId: String,
  systemNumber: String,
  lab: String,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("LabAllocation", schema);