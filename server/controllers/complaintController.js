const axios = require("axios");
const Complaint = require("../models/Complaint");
const User = require("../models/User");
const ollama = require("ollama");

// ======================================================
// AI COMPLAINT ANALYSIS (FIXED)
// ======================================================

const analyzeComplaintWithAI = async (title, description) => {
  const text = `${title} ${description}`.toLowerCase();

  // ---------- 1. Keyword-based detection (reliable fallback) ----------
  const keywordRules = [
    {
      category: "Road",
      department: "Road Department",
      keywords: [
        "pothole", "road", "street", "footpath", "sidewalk", "bridge",
        "highway", "traffic signal", "speed breaker", "road damage",
        "cracked road", "broken road", "asphalt", "pavement"
      ],
    },
    {
      category: "Water",
      department: "Water Supply",
      keywords: [
        "water", "pipeline", "leak", "tap", "supply", "drainage",
        "sewage", "flood", "water logging", "pipe burst", "no water",
        "dirty water", "contaminated"
      ],
    },
    {
      category: "Electricity",
      department: "Electricity",
      keywords: [
        "electricity", "power", "light", "street light", "transformer",
        "wire", "current", "blackout", "outage", "pole", "electric",
        "power cut", "no electricity"
      ],
    },
    {
      category: "Garbage",
      department: "Sanitation",
      keywords: [
        "garbage", "waste", "trash", "dustbin", "litter", "dump",
        "cleaning", "sanitation", "rubbish", "solid waste", "dirty"
      ],
    },
  ];

  let keywordResult = null;
  let maxMatches = 0;

  for (const rule of keywordRules) {
    let matches = 0;
    for (const kw of rule.keywords) {
      if (text.includes(kw)) matches++;
    }
    if (matches > maxMatches) {
      maxMatches = matches;
      keywordResult = {
        category: rule.category,
        department: rule.department,
        confidence: Math.min(0.92, 0.55 + matches * 0.12),
      };
    }
  }

  // ---------- 2. AI Analysis ----------
  const prompt = `
You are a civic complaint classifier. Return ONLY valid JSON. No extra text.

Complaint Title: ${title}
Complaint Description: ${description}

You MUST choose EXACTLY one value from each list below (copy the spelling exactly):

Categories: ["Road", "Water", "Electricity", "Garbage", "General"]
Departments: ["Road Department", "Water Supply", "Electricity", "Sanitation", "General"]
Priorities: ["Low", "Medium", "High"]

Rules:
- Match category and department based on the main problem.
- Priority:
  - High → safety risk, health hazard, complete disruption
  - Medium → inconvenience but manageable
  - Low → minor issue
- confidence must be a number between 0 and 1

Return exactly this format:
{"category":"Road","department":"Road Department","priority":"High","confidence":0.91}
`;

  let aiResult = null;

  try {
    const response = await ollama.chat({
      model: "llama3.2",
      messages: [{ role: "user", content: prompt }],
      options: {
        temperature: 0.1, // more deterministic
      },
    });

    let raw = response.message.content.trim();
    raw = raw.replace(/```json/gi, "").replace(/```/g, "").trim();

    // extract JSON object if extra text comes
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      raw = jsonMatch[0];
    }

    const parsed = JSON.parse(raw);

    const allowedCategories = ["Road", "Water", "Electricity", "Garbage", "General"];
    const allowedDepartments = [
      "Road Department",
      "Water Supply",
      "Electricity",
      "Sanitation",
      "General",
    ];
    const allowedPriorities = ["Low", "Medium", "High"];

    // normalize case
    const cat = String(parsed.category || "").trim();
    const dept = String(parsed.department || "").trim();
    const pri = String(parsed.priority || "").trim();

    const category = allowedCategories.find(
      (c) => c.toLowerCase() === cat.toLowerCase()
    ) || "General";

    const department = allowedDepartments.find(
      (d) => d.toLowerCase() === dept.toLowerCase()
    ) || "General";

    const priority = allowedPriorities.find(
      (p) => p.toLowerCase() === pri.toLowerCase()
    ) || "Medium";

    let confidence = Number(parsed.confidence);
    if (!Number.isFinite(confidence) || confidence < 0 || confidence > 1) {
      confidence = 0.5;
    }

    aiResult = { category, department, priority, confidence };
  } catch (err) {
    console.log("AI parsing failed:", err.message);
  }

  // ---------- 3. Final decision logic ----------
  // Prefer keyword result if AI says General or confidence is low
  if (
    keywordResult &&
    (!aiResult ||
      aiResult.category === "General" ||
      aiResult.confidence < 0.55)
  ) {
    return {
      category: keywordResult.category,
      department: keywordResult.department,
      priority: aiResult?.priority || "Medium",
      confidence: Math.max(keywordResult.confidence, aiResult?.confidence || 0),
    };
  }

  // If AI gave good result, use it
  if (aiResult && aiResult.category !== "General") {
    return aiResult;
  }

  // Last fallback
  return {
    category: "General",
    department: "General",
    priority: "Medium",
    confidence: 0.3,
  };
};


// ======================================================
// CREATE COMPLAINT
// ======================================================

const createComplaint = async (req, res) => {
  try {
    const title = req.body.title || "";
    const description = req.body.description || "";

    // ==================================================
    // 1. AI ANALYSIS
    // ==================================================
    let aiResult;

    try {
      aiResult = await analyzeComplaintWithAI(title, description);
      console.log("AI Analysis:", aiResult);
    } catch (error) {
      console.log("Ollama AI Analysis Failed:", error.message);

      aiResult = {
        category: "General",
        department: "General",
        priority: "Medium",
        confidence: 0,
      };
    }

    // ==================================================
    // 2. AUTOMATIC OFFICER ASSIGNMENT
    // ==================================================
    let assignedOfficer = null;

    try {
      const officer = await User.findOne({
        role: "officer",
        department: aiResult.department,
      }).select("_id name email department");

      if (officer) {
        assignedOfficer = officer._id;
        console.log("Officer Assigned:", officer.name);
      } else {
        console.log("No officer found for department:", aiResult.department);
      }
    } catch (error) {
      console.log("Officer Assignment Failed:", error.message);
    }

    // ==================================================
    // 3. COORDINATES
    // ==================================================
    const latitude = Number(req.body.latitude);
    const longitude = Number(req.body.longitude);

    const validLatitude = Number.isFinite(latitude) ? latitude : null;
    const validLongitude = Number.isFinite(longitude) ? longitude : null;

    // ==================================================
    // 4. LOCATION
    // ==================================================
    let locationData = {};
    let civicContext = {};

    // Prefer frontend-sent locationData if available
    if (req.body.locationData) {
      try {
        locationData =
          typeof req.body.locationData === "string"
            ? JSON.parse(req.body.locationData)
            : req.body.locationData;
      } catch (e) { }
    }

    if (req.body.civicContext) {
      try {
        civicContext =
          typeof req.body.civicContext === "string"
            ? JSON.parse(req.body.civicContext)
            : req.body.civicContext;
      } catch (e) { }
    }

    // If no locationData yet and we have coordinates → reverse geocode
    if (
      (!locationData || Object.keys(locationData).length === 0) &&
      validLatitude !== null &&
      validLongitude !== null
    ) {
      try {
        const geoResponse = await axios.get(
          "https://nominatim.openstreetmap.org/reverse",
          {
            params: {
              lat: validLatitude,
              lon: validLongitude,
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
          district: address.state_district || address.district || "",
          city: address.city || address.town || address.village || "",
          ward: address.ward || "",
          pincode: address.postcode || "",
          locality: address.suburb || address.neighbourhood || "",
          street: address.road || "",
          formattedAddress: geoResponse.data.display_name || "",
        };

        civicContext = {
          municipalCorporation:
            address.city_district || address.municipality || "",
          wardName: address.ward || "",
          relevantDepartment: aiResult.department,
        };
      } catch (error) {
        console.log("Reverse Geocoding Failed:", error.message);
      }
    }

    // ==================================================
    // 5. CREATE COMPLAINT
    // ==================================================
    const complaint = await Complaint.create({
      user: req.user.id,
      title,
      description,

      category: aiResult.category,
      aiCategory: aiResult.category,
      department: aiResult.department,
      priority: aiResult.priority,
      aiConfidence: aiResult.confidence,

      assignedOfficer,

      location: locationData,
      latitude: validLatitude,
      longitude: validLongitude,
      civicContext,

      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    // ==================================================
    // 6. GET ASSIGNED OFFICER DETAILS
    // ==================================================
    let officerData = null;
    if (assignedOfficer) {
      officerData = await User.findById(assignedOfficer).select(
        "_id name email department"
      );
    }

    // ==================================================
    // 7. RESPONSE
    // ==================================================
    res.status(201).json({
      success: true,
      message: "Complaint Submitted Successfully",
      complaint,
      aiAnalysis: {
        category: aiResult.category,
        department: aiResult.department,
        priority: aiResult.priority,
        confidence: aiResult.confidence,
      },
      assignedOfficer: officerData,
    });
  } catch (error) {
    console.log("Create Complaint Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL COMPLAINTS
// ======================================================

const getComplaints = async (
  req,
  res
) => {

  try {

    const complaints =
      await Complaint.find()
        .populate(
          "user",
          "name email role"
        )
        .populate(
          "assignedOfficer",
          "name email department"
        );

    res.status(200).json({

      success: true,

      count:
        complaints.length,

      complaints,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message,

    });
  }
};


// ======================================================
// GET SINGLE COMPLAINT
// ======================================================

const getComplaint = async (
  req,
  res
) => {

  try {

    const complaint =
      await Complaint.findById(
        req.params.id
      )
        .populate(
          "user",
          "name email"
        )
        .populate(
          "assignedOfficer",
          "name email department"
        );

    if (!complaint) {

      return res.status(404).json({

        success: false,

        message:
          "Complaint Not Found",

      });
    }

    res.status(200).json({

      success: true,

      complaint,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message,

    });
  }
};


// ======================================================
// UPDATE COMPLAINT STATUS
// ======================================================

const updateComplaintStatus = async (
  req,
  res
) => {

  try {

    const complaint =
      await Complaint.findById(
        req.params.id
      );

    if (!complaint) {

      return res.status(404).json({

        success: false,

        message:
          "Complaint Not Found",

      });
    }

    complaint.status =
      req.body.status;

    if (
      req.body.status === "Resolved"
    ) {

      complaint.resolvedAt =
        new Date();

    }

    await complaint.save();

    res.status(200).json({

      success: true,

      message:
        "Complaint Status Updated",

      complaint,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message,

    });
  }
};


// ======================================================
// DELETE COMPLAINT
// ======================================================

const deleteComplaint = async (
  req,
  res
) => {

  try {

    const complaint =
      await Complaint.findById(
        req.params.id
      );

    if (!complaint) {

      return res.status(404).json({

        success: false,

        message:
          "Complaint Not Found",

      });
    }

    await complaint.deleteOne();

    res.status(200).json({

      success: true,

      message:
        "Complaint Deleted Successfully",

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message:
        error.message,

    });
  }
};


// ======================================================
// GET MY COMPLAINTS
// ======================================================

const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.user.id,
    })
      .populate("assignedOfficer", "name email department")
      .sort({ createdAt: -1 });   // ← yeh line add karo (newest first)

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


// ======================================================
// GET OFFICER COMPLAINTS
// ======================================================

const getOfficerComplaints = async (req, res) => {
  try {
    const filter = {
      department: req.user.department,
    };

    // Priority filter (High / Medium / Low)
    if (req.query.priority && req.query.priority !== "All") {
      filter.priority = req.query.priority;
    }

    // Status filter (Pending / In Progress / Resolved etc.)
    if (req.query.status && req.query.status !== "All") {
      filter.status = req.query.status;
    }

    const complaints = await Complaint.find(filter)
      .populate("user", "name email")
      .populate("assignedOfficer", "name email department")
      .sort({ createdAt: -1 });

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

// ======================================================
// EXPORTS
// ======================================================

module.exports = {

  createComplaint,

  getComplaints,

  getComplaint,

  updateComplaintStatus,

  deleteComplaint,

  getMyComplaints,

  getOfficerComplaints,

};