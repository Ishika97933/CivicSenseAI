const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  createComplaint,
  getComplaints,
  getComplaint,
  updateComplaintStatus,
  deleteComplaint,
  getMyComplaints,
  getOfficerComplaints,
} = require("../controllers/complaintController");

// Citizen
router.post(
  "/",
  protect,
  upload.single("image"),
  createComplaint
);

// All Users
router.get("/", protect, getComplaints);

router.get("/my", protect, getMyComplaints);

router.get("/officer", protect, getOfficerComplaints);

// Single Complaint
router.get("/:id", protect, getComplaint);


router.put("/:id", protect, updateComplaintStatus);

router.delete("/:id", protect, deleteComplaint);




module.exports = router;