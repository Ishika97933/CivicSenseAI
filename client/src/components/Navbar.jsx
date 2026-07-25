import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import { getMyProfile } from "../services/authService";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

useEffect(() => {
  loadUser();
}, []);

const loadUser = async () => {
  try {
    const res = await getMyProfile();
    setUser(res.user);
  } catch (error) {
    console.log(error);
  }
};

  const navigate = useNavigate();

  const handleLogout = () => {

  logout();

  toast.success("Logout Successfully");

  navigate("/login");

};

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-md">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}

        <Link to="/" className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-blue-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            C
          </div>

          <div>

            <h2 className="text-2xl font-bold text-blue-800">
              CivicSense
            </h2>

            <p className="text-xs text-gray-500">
              AI Complaint Portal
            </p>

          </div>

        </Link>

        {/* Menu */}

        <ul className="hidden lg:flex items-center gap-10 font-medium text-gray-700">

          <li>
            <a
              href="#home"
              className="hover:text-blue-700 transition"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#features"
              className="hover:text-blue-700 transition"
            >
              Features
            </a>
          </li>

          <li>
            <a
              href="#departments"
              className="hover:text-blue-700 transition"
            >
              Departments
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-blue-700 transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {!user ? (
            <>

              <Link
                to="/login"
                className="hidden md:block px-5 py-2 border border-blue-700 rounded-full text-blue-700 hover:bg-blue-700 hover:text-white transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-6 py-2.5 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition shadow-lg"
              >
                Register
              </Link>

            </>
          ) : (
            <>
            <>
            <>
  {/* Citizen Only */}

  {user.role === "citizen" && (
    <>
      <Link
        to="/complaint"
        className="hidden lg:block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full transition"
      >
        Report Complaint
      </Link>

      <Link
        to="/my-complaints"
        className="hidden lg:block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition"
      >
        My Complaints
      </Link>
    </>
  )}

  {/* Officer Only */}

  {user.role === "officer" && (
    <Link
      to="/officer"
      className="hidden lg:block bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-full transition"
    >
      Officer Dashboard
    </Link>
  )}

  {/* Admin Only */}

  {user.role === "admin" && (
    <Link
      to="/admin"
      className="hidden lg:block bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-full transition"
    >
      Admin Dashboard
    </Link>
  )}



  <Link to="/profile">

  {user?.profileImage ? (

    <img
      src={`http://localhost:5000${user.profileImage}`}
      alt="Profile"
      className="w-11 h-11 rounded-full object-cover border-2 border-blue-700 hover:scale-105 transition cursor-pointer"
    />

  ) : (

    <FaUserCircle className="text-4xl text-blue-700 hover:text-blue-900 transition cursor-pointer" />

  )}

</Link>

  <button
    onClick={handleLogout}
    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition"
  >
    Logout
  </button>
</>
</>

            </>
          )}

        </div>

      </div>

    </nav>
  );
};

export default Navbar;