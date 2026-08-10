import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLock, FaArrowLeft } from "react-icons/fa";
import toast from "react-hot-toast";
import { changePassword } from "../services/authService";

function ChangePassword() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await changePassword(formData);

      toast.success(res.message);

      navigate("/profile");

    } catch (err) {

      toast.error(err.response?.data?.message || "Password Change Failed");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-10">

        <Link
          to="/profile"
          className="flex items-center gap-2 text-blue-700 mb-6"
        >
          <FaArrowLeft />
          Back to Profile
        </Link>

        <h1 className="text-4xl font-bold text-center mb-8">
          Change Password
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="flex items-center border rounded-xl overflow-hidden">
            <div className="bg-gray-100 px-4 py-4">
              <FaLock />
            </div>

            <input
              type="password"
              name="currentPassword"
              placeholder="Current Password"
              value={formData.currentPassword}
              onChange={handleChange}
              className="flex-1 px-4 py-4 outline-none"
              required
            />
          </div>

          <div className="flex items-center border rounded-xl overflow-hidden">
            <div className="bg-gray-100 px-4 py-4">
              <FaLock />
            </div>

            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="flex-1 px-4 py-4 outline-none"
              required
            />
          </div>

          <div className="flex items-center border rounded-xl overflow-hidden">
            <div className="bg-gray-100 px-4 py-4">
              <FaLock />
            </div>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="flex-1 px-4 py-4 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-semibold"
          >
            {loading ? "Updating..." : "Change Password"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default ChangePassword;