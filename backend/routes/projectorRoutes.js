const express = require("express");
const router = express.Router();

const {
  requestProjector,
  getAllRequests,
  updateRequestStatus
} = require("../controllers/projectorController");

const auth = require("../middleware/auth");

// Faculty → Request
router.post("/request", auth, requestProjector);

// Admin → View all
router.get("/", auth, getAllRequests);

// Admin → Approve/Reject
router.put("/:id", auth, updateRequestStatus);

module.exports = router;