const Lab = require("../models/LabAllocation");

// Allocate system
exports.allocateSystem = async (req, res) => {
  const allocation = new Lab(req.body);
  await allocation.save();
  res.json({ msg: "System allocated" });
};

// Get student allocation
exports.getStudentAllocation = async (req, res) => {
  const data = await Lab.find({ studentId: req.params.id });
  res.json(data);
};