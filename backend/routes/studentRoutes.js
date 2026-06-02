const express = require("express");
const router = express.Router();
const student = require("../controllers/studentController");
const auth = require("../middleware/auth");

router.get("/attendance/:id", auth, student.getAttendance);
router.get("/marks/:id", auth, student.getMarks);

module.exports = router;