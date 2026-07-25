import API from "./api";

// Create Complaint
export const createComplaint = async (formData) => {
  const response = await API.post(
    "/complaints",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// My Complaints
export const getMyComplaints = async () => {
  const response = await API.get("/complaints/my");

  return response.data;
};

// Delete Complaint
export const deleteComplaint = async (id) => {
  const response = await API.delete(`/complaints/${id}`);
  return response.data;
};

// Officer Complaints
export const getOfficerComplaints = async () => {

  const response = await API.get("/complaints/officer");

  return response.data;

};

// Update Complaint Status
export const updateComplaintStatus = async (id, status) => {

  const response = await API.put(`/complaints/${id}`, {
    status,
  });

  return response.data;

};