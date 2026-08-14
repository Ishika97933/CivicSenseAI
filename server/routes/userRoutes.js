const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {getMyProfile,uploadProfileImage} = require("../controllers/userController");
const { updateProfile, } = require("../controllers/authController");


router.get(
  "/profile",
  protect,
  getMyProfile,
);

router.get(
  "/admin",
  protect,
  authorize("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  }
);

router.get(
  "/officer",
  protect,
  authorize("officer"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Officer",
    });
  }
);

router.put(
  "/profile/image",
  protect,
  upload.single("image"),
  uploadProfileImage
);

router.put("/profile", protect, updateProfile);

module.exports = router;