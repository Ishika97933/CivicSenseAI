import API from "./api";

// Create Complaint
export const createComplaint = async (formData) => {
  const response = await API.post("/complaints", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// My Complaints  ← yeh frontend ke liye sahi hai
export const getMyComplaints = async () => {
  const response = await API.get("/complaints/my"); // ya jo aapka route hai
  return response.data;
};

// Delete Complaint
export const deleteComplaint = async (id) => {
  const response = await API.delete(`/complaints/${id}`);
  return response.data;
};

// Officer Complaints
export const getOfficerComplaints = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.priority && filters.priority !== "All") {
    params.append("priority", filters.priority);
  }

  if (filters.status && filters.status !== "All") {
    params.append("status", filters.status);
  }

  const query = params.toString();
  const url = query ? `/complaints/officer?${query}` : "/complaints/officer";

  const response = await API.get(url);
  return response.data;
};

// Update Complaint Status
export const updateComplaintStatus = async (id, status) => {
  const response = await API.put(`/complaints/${id}`, {
    status,
  });
  return response.data;
};