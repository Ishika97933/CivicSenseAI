import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaArrowLeft } from "react-icons/fa";
import toast from "react-hot-toast";

import { loginUser } from "../services/authService";
import loginImg from "../assets/register.png";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

      const res = await loginUser(formData);

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      login(res.user);

      toast.success(res.message);

      if (res.user.role === "admin") {
        navigate("/admin");
      } else if (res.user.role === "officer") {
        navigate("/officer");
      } else {
        navigate("/citizen");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4 py-6">

      <div className="w-full max-w-5xl h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* Left */}

        <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-blue-700 to-blue-900 p-6">

          <img
            src={loginImg}
            alt="login"
            className="w-72 h-72 object-contain"
          />

          <h2 className="text-white text-3xl font-bold mt-4">
            Welcome Back
          </h2>

          <p className="text-blue-100 text-center mt-3 leading-6 max-w-sm">
            Login to CivicSense AI and manage your
            complaints in one place.
          </p>

        </div>

        {/* Right */}

        <div className="flex flex-col justify-center px-10">

          <Link
            to="/"
            className="flex items-center gap-2 text-blue-700 mb-5"
          >
            <FaArrowLeft />
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Login
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="flex items-center border rounded-xl overflow-hidden">

              <div className="bg-gray-100 px-4 py-4">
                <FaEnvelope className="text-gray-500" />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="flex-1 px-4 py-4 outline-none"
                required
              />

            </div>

            <div className="flex items-center border rounded-xl overflow-hidden">

              <div className="bg-gray-100 px-4 py-4">
                <FaLock className="text-gray-500" />
              </div>

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="flex-1 px-4 py-4 outline-none"
                required
              />

            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-blue-700 hover:text-blue-900 hover:underline font-medium">
              Forgot Password?
              </Link>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-700 hover:bg-blue-800 transition duration-300 text-white py-4 rounded-xl text-lg font-semibold shadow-lg">
                {loading ? "Logging In..." : "Login"}
            </button>

          </form>

          <p className="text-center mt-5 text-gray-600">

            Don't have an account?

            <Link
              to="/register"
              className="text-blue-700 font-semibold ml-2"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;