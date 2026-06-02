const Projector = require("../models/Projector");

// =======================================
// 🎓 FACULTY → SEND PROJECTOR REQUEST
// =======================================
exports.requestProjector = async (req, res) => {
  try {
    const { topic, date } = req.body;

    // 🔐 Get faculty id from token
    const facultyId = req.user.id;

    if (!topic || !date) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const newRequest = new Projector({
      facultyId,
      topic,
      date,
      status: "Pending"
    });

    await newRequest.save();

    res.status(200).json({ msg: "Request sent", data: newRequest });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

// =======================================
// 👑 ADMIN → GET ALL REQUESTS
// =======================================
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await Projector.find().sort({ createdAt: -1 });

    res.json(requests);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// =======================================
// 👑 ADMIN → APPROVE / REJECT REQUEST
// =======================================
exports.updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ msg: "Status required" });
    }

    const updatedRequest = await Projector.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({ msg: "Request not found" });
    }

    res.json({
      msg: "Status updated successfully",
      data: updatedRequest
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};