const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  name: String,
  department: String
});

module.exports = mongoose.model("Subject", subjectSchema);
