import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import UserDropdown from "./UserDropdown";
import { useState, useRef, useEffect } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goToSection = (section) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 500);
    } else {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
            C
          </div>
          <div className="leading-tight">
            <span className="text-lg font-bold text-slate-800 tracking-tight">
              CivicSense
            </span>
            <p className="text-[11px] text-slate-500 -mt-0.5">
              AI Complaint Portal
            </p>
          </div>
        </Link>

        {/* Center Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
          <li>
            <button
              onClick={() => goToSection("home")}
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("features")}
              className="hover:text-blue-600 transition-colors"
            >
              Features
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("departments")}
              className="hover:text-blue-600 transition-colors"
            >
              Departments
            </button>
          </li>
          <li>
            <button
              onClick={() => goToSection("contact")}
              className="hover:text-blue-600 transition-colors"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex px-4 py-1.5 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-flex px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {/* Role based buttons */}
              {user.role === "citizen" && (
                <>
                  <Link
                    to="/complaint"
                    className="hidden lg:inline-flex px-3.5 py-1.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                  >
                    Report Complaint
                  </Link>
                  <Link
                    to="/my-complaints"
                    className="hidden lg:inline-flex px-3.5 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    My Complaints
                  </Link>
                </>
              )}

              {user.role === "officer" && (
                <Link
                  to="/officer"
                  className="hidden lg:inline-flex px-3.5 py-1.5 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-colors"
                >
                  Officer Dashboard
                </Link>
              )}

              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="hidden lg:inline-flex px-3.5 py-1.5 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors"
                >
                  Admin Dashboard
                </Link>
              )}

              {/* Profile Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setOpenDropdown(!openDropdown)}
                  className="flex items-center focus:outline-none"
                >
                  {user?.profileImage ? (
                    <img
                      src={`http://localhost:5000${user.profileImage}`}
                      alt="Profile"
                      className="w-9 h-9 rounded-full object-cover border-2 border-blue-200 hover:border-blue-400 transition"
                    />
                  ) : (
                    <FaUserCircle className="text-[34px] text-blue-600 hover:text-blue-700 transition" />
                  )}
                </button>

                {openDropdown && (
                  <UserDropdown user={user} logout={handleLogout} />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;