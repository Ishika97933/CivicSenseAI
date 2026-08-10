const User = require("../models/User");
const Complaint = require("../models/Complaint");

const getAdminStats = async (req, res) => {
  try {
    // Users
    const totalUsers = await User.countDocuments();

    const citizens = await User.countDocuments({
      role: "citizen",
    });

    const officers = await User.countDocuments({
      role: "officer",
    });

    // Complaints
    const totalComplaints = await Complaint.countDocuments();

    const pending = await Complaint.countDocuments({
      status: "Pending",
    });

    const assigned = await Complaint.countDocuments({
      status: "Assigned",
    });

    const inProgress = await Complaint.countDocuments({
      status: "In Progress",
    });

    const resolved = await Complaint.countDocuments({
      status: "Resolved",
    });

    const rejected = await Complaint.countDocuments({
      status: "Rejected",
    });

    // Priority
    const highPriority = await Complaint.countDocuments({
      priority: "High",
    });

    const mediumPriority = await Complaint.countDocuments({
      priority: "Medium",
    });

    const lowPriority = await Complaint.countDocuments({
      priority: "Low",
    });

    res.status(200).json({
      success: true,

      stats: {
        users: {
          total: totalUsers,
          citizens,
          officers,
        },

        complaints: {
          total: totalComplaints,
          pending,
          assigned,
          inProgress,
          resolved,
          rejected,
        },

        priority: {
          high: highPriority,
          medium: mediumPriority,
          low: lowPriority,
        },
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  getAdminStats,
};