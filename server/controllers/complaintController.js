const axios = require("axios");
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

    let locationData = {};
    let civicContext = {};

    if (req.body.latitude && req.body.longitude) {
      try {
        const geoResponse = await axios.get(
          "https://nominatim.openstreetmap.org/reverse",
          {
            params: {
              lat: req.body.latitude,
              lon: req.body.longitude,
              format: "json",
              addressdetails: 1,
            },
            headers: {
              "User-Agent": "CivicSense-AI-Complaint-Portal",
            },
          }
        );

        const address = geoResponse.data.address || {};

        locationData = {
          country: address.country || "",
          state: address.state || "",
          district:
            address.state_district ||
            address.district ||
            "",
          city:
            address.city ||
            address.town ||
            address.village ||
            "",
          ward:
            address.ward ||
            "",
          pincode:
            address.postcode ||
            "",
          locality:
            address.suburb ||
            address.neighbourhood ||
            "",
          street:
            address.road ||
            "",
          formattedAddress:
            geoResponse.data.display_name ||
            "",
        };

        civicContext = {
          municipalCorporation:
            address.city_district ||
            address.municipality ||
            "",
          wardNumber: "",
          wardName:
            address.ward || "",
          policeStation: "",
          assemblyConstituency: "",
          lokSabhaConstituency: "",
          relevantDepartment:
            department,
        };

      } catch (error) {
        console.log("Reverse Geocoding Failed:", error.message);
      }
    }

    const complaint = await Complaint.create({
      user: req.user.id,

      title: req.body.title,

      description: req.body.description,

      category: req.body.category,

      department,

      location: locationData,

      latitude: req.body.latitude
        ? Number(req.body.latitude)
        : null,

      longitude: req.body.longitude
        ? Number(req.body.longitude)
        : null,

      civicContext,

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