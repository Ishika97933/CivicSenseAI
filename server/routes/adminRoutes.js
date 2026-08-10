const express = require("express");
const router = express.Router();

const { getAdminStats } = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");

// Admin Statistics
router.get("/stats", protect, (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin Access Required",
    });
  }

  next();
}, getAdminStats);

module.exports = router;