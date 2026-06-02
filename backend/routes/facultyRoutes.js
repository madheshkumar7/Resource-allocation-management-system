const express = require("express");
const router = express.Router();
const faculty = require("../controllers/facultyController");
const auth = require("../middleware/auth");

router.post("/attendance", auth, faculty.markAttendance);
router.post("/marks", auth, faculty.uploadMarks);

module.exports = router;