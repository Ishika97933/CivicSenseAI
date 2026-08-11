const User = require("../models/User");
const Complaint = require("../models/Complaint");

const getAdminStats = async (req, res) => {
  try {
    // ================= USERS =================

    const totalUsers = await User.countDocuments();

    const citizens = await User.countDocuments({
      role: "citizen",
    });

    const officers = await User.countDocuments({
      role: "officer",
    });


    // ================= COMPLAINTS =================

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


    // ================= PRIORITY =================

    const highPriority = await Complaint.countDocuments({
      priority: "High",
    });

    const mediumPriority = await Complaint.countDocuments({
      priority: "Medium",
    });

    const lowPriority = await Complaint.countDocuments({
      priority: "Low",
    });


    // ================= DEPARTMENT ANALYTICS =================

    const departmentStats = await Complaint.aggregate([
      {
        $group: {
          _id: "$department",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);


    // ================= CATEGORY ANALYTICS =================

    const categoryStats = await Complaint.aggregate([
      {
        $group: {
          _id: "$category",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);


    // ================= MONTHLY COMPLAINT TREND =================

    const complaintTrend = await Complaint.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },

      {
        $project: {
          _id: 0,
          year: "$_id.year",
          month: "$_id.month",
          count: 1,
        },
      },
    ]);

    // ================= RESPONSE =================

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

        departments: departmentStats,

        categories: categoryStats,

        trend: complaintTrend,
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