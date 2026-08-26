const getAIAnalysis = async (title, description, category) => {
  const text = `${title} ${description} ${category}`.toLowerCase();

  let aiCategory = category;
  let department = "General";
  let priority = "Medium";
  let aiConfidence = 0.70;

  if (
    text.includes("road") ||
    text.includes("pothole") ||
    text.includes("street") ||
    text.includes("road damage")
  ) {
    aiCategory = "Road";
    department = "Road Department";
    aiConfidence = 0.90;
  }

  else if (
    text.includes("water") ||
    text.includes("pipe") ||
    text.includes("leakage") ||
    text.includes("drain")
  ) {
    aiCategory = "Water";
    department = "Water Supply";
    aiConfidence = 0.90;
  }

  else if (
    text.includes("electric") ||
    text.includes("electricity") ||
    text.includes("light") ||
    text.includes("transformer")
  ) {
    aiCategory = "Electricity";
    department = "Electricity";
    aiConfidence = 0.90;
  }

  else if (
    text.includes("garbage") ||
    text.includes("waste") ||
    text.includes("dustbin") ||
    text.includes("sanitation")
  ) {
    aiCategory = "Garbage";
    department = "Sanitation";
    aiConfidence = 0.90;
  }

  // Priority detection
  if (
    text.includes("emergency") ||
    text.includes("danger") ||
    text.includes("accident") ||
    text.includes("urgent")
  ) {
    priority = "High";
  }

  else if (
    text.includes("minor") ||
    text.includes("small")
  ) {
    priority = "Low";
  }

  return {
    aiCategory,
    department,
    priority,
    aiConfidence,
  };
};

module.exports = {
  getAIAnalysis,
};