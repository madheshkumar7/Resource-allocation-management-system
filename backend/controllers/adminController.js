const User = require("../models/User");
const Department = require("../models/Department");
const Subject = require("../models/Subject");
const Notice = require("../models/Notice");
const bcrypt = require("bcryptjs");

// Add User
exports.addUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    password: hashed,
    role,
  });

  await user.save();
  res.json({ msg: "User added" });
};

// Delete User
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "User deleted" });
};

// Add Department
exports.addDepartment = async (req, res) => {
  const dept = new Department({ name: req.body.name });
  await dept.save();
  res.json({ msg: "Department added" });
};

// Add Subject
exports.addSubject = async (req, res) => {
  const subject = new Subject(req.body);
  await subject.save();
  res.json({ msg: "Subject added" });
};

// Create Notice
exports.createNotice = async (req, res) => {
  const notice = new Notice(req.body);
  await notice.save();
  res.json({ msg: "Notice created" });
};

// Dashboard Stats
exports.getStats = async (req, res) => {
  const users = await User.countDocuments();
  const departments = await Department.countDocuments();
  const subjects = await Subject.countDocuments();
  const notices = await Notice.countDocuments();

  res.json({
    users,
    departments,
    subjects,
    notices,
  });
};