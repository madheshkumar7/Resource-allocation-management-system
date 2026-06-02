const express = require("express");
const router = express.Router();
const lab = require("../controllers/labController");
const auth = require("../middleware/auth");

router.post("/allocate", auth, lab.allocateSystem);
router.get("/:id", auth, lab.getStudentAllocation);

module.exports = router;