import API from "./api";

export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

export const resetPassword = async (data) => {
  const response = await API.post("/auth/reset-password", data);
  return response.data;
};

// Get Logged In User Profile
export const getMyProfile = async () => {

  const response = await API.get("/user/profile");

  return response.data;

};

// Upload Profile Image
export const uploadProfileImage = async (formData) => {

  const response = await API.put(
    "/user/profile/image",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;

};

export const updateProfile = async (data) => {
  const token = localStorage.getItem("token");

  const res = await axios.put(
    `${API_URL}/users/profile`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};