const User = require("../models/User");

// Get Logged In User
const getMyProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id).select("-password");

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// Upload Profile Image
const uploadProfileImage = async (req, res) => {

  try {

    const user = await User.findById(req.user.id);

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });

    }

    if (req.file) {

      user.profileImage = `/uploads/${req.file.filename}`;

    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile Image Updated Successfully",
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  getMyProfile,
  uploadProfileImage,
};