const Complaint = require("../models/Complaint");

// Create Complaint
// Create Complaint
const createComplaint = async (req, res) => {
  try {
    // Auto Assign Department
    let department = "";

    switch (req.body.category) {
      case "Road":
        department = "Road Department";
        break;

      case "Water":
        department = "Water Supply";
        break;

      case "Electricity":
        department = "Electricity";
        break;

      case "Garbage":
        department = "Sanitation";
        break;

      default:
        department = "General";
    }

    const complaint = await Complaint.create({
      user: req.user.id,

      title: req.body.title,

      description: req.body.description,

      category: req.body.category,

      department,

      location: req.body.location,

      // Location Coordinates
      latitude: req.body.latitude
        ? Number(req.body.latitude)
        : null,

      longitude: req.body.longitude
        ? Number(req.body.longitude)
        : null,

      image: req.file
        ? `/uploads/${req.file.filename}`
        : "",
    });

    res.status(201).json({
      success: true,
      message: "Complaint Submitted Successfully",
      complaint,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Complaints
const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate(
      "user",
      "name email role"
    );

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Complaint
const getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint Not Found",
      });
    }

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Complaint Status
const updateComplaintStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint Not Found",
      });
    }

    complaint.status = req.body.status;

    await complaint.save();

    res.status(200).json({
      success: true,
      message: "Complaint Status Updated",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Complaint
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint Not Found",
      });
    }

    await complaint.deleteOne();

    res.status(200).json({
      success: true,
      message: "Complaint Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get Logged In User Complaints
const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.user.id,
    });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Officer Department Complaints
const getOfficerComplaints = async (req, res) => {

  try {

    const complaints = await Complaint.find({
      department: req.user.department,
    }).populate("user", "name email");

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaint,
  updateComplaintStatus,
  deleteComplaint,
  getMyComplaints,
  getOfficerComplaints,
};