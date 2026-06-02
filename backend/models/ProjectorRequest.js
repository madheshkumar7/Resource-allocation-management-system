const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  facultyId: String,
  topic: String,
  date: String,
  status: { type: String, default: "Pending" },
});

module.exports = mongoose.model("ProjectorRequest", schema);