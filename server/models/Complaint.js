const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      default: "",
    },

    assignedOfficer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Location
    location: {
      country: { type: String, default: "" },
      state: { type: String, default: "" },
      district: { type: String, default: "" },
      city: { type: String, default: "" },
      ward: { type: String, default: "" },

      pincode: { type: String, default: "" },
      locality: { type: String, default: "" },
      street: { type: String, default: "" },

      formattedAddress: { type: String, default: "" },
    },

    latitude: {
      type: Number,
      default: null,
    },

    longitude: {
      type: Number,
      default: null,
    },

    // Civic Context
    civicContext: {
      municipalCorporation: {
        type: String,
        default: "",
      },

      wardNumber: {
        type: String,
        default: "",
      },

      wardName: {
        type: String,
        default: "",
      },

      policeStation: {
        type: String,
        default: "",
      },

      assemblyConstituency: {
        type: String,
        default: "",
      },

      lokSabhaConstituency: {
        type: String,
        default: "",
      },

      relevantDepartment: {
        type: String,
        default: "",
      },
    },

    image: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "In Progress",
        "Resolved",
        "Rejected",
      ],
      default: "Pending",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    resolvedAt: {
      type: Date,
    },

    feedback: {
      type: String,
      default: "",
    },

    rating: {
      type: Number,
      default: 0,
    },

    aiCategory: {
      type: String,
      default: "",
    },

    aiConfidence: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", complaintSchema);