const express = require("express");
const router = express.Router();

const admin = require("../controllers/adminController");
const auth = require("../middleware/auth");

// Users
router.post("/add-user", auth, admin.addUser);
router.delete("/delete-user/:id", auth, admin.deleteUser);

// Department
router.post("/add-department", auth, admin.addDepartment);

// Subject
router.post("/add-subject", auth, admin.addSubject);

// Notice
router.post("/create-notice", auth, admin.createNotice);

// Stats
router.get("/stats", auth, admin.getStats);

module.exports = router;