import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaEnvelope, FaLock } from "react-icons/fa";
import toast from "react-hot-toast";
import { resetPassword } from "../services/authService";

function ForgotPassword() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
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

    if (formData.newPassword !== formData.confirmPassword) {
      return toast.error("New passwords do not match");
    }

    try {
      setLoading(true);

      const res = await resetPassword(formData);

      toast.success(res.message);

      navigate("/login");

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

        <Link
          to="/login"
          className="flex items-center gap-2 text-blue-700 mb-6"
        >
          <FaArrowLeft />
          Back to Login
        </Link>

        <h2 className="text-3xl font-bold mb-2">
          Reset Password
        </h2>

        <p className="text-gray-500 mb-8">
          Enter your registered email and new password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="flex items-center border rounded-xl px-4">
            <FaEnvelope className="text-gray-500" />
            <input
              type="email"
              name="email"
              placeholder="Registered Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-4 outline-none"
              required
            />
          </div>

          <div className="flex items-center border rounded-xl px-4">
            <FaLock className="text-gray-500" />
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full p-4 outline-none"
              required
            />
          </div>

          <div className="flex items-center border rounded-xl px-4">
            <FaLock className="text-gray-500" />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-4 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-semibold"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default ForgotPassword;