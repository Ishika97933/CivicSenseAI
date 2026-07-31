import { Link } from "react-router-dom";
import {
  FaUser,
  FaHome,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";

const UserDropdown = ({ user, logout }) => {
  return (
    <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border overflow-hidden z-50">

      {/* User Info */}

      <div className="px-5 py-4 bg-blue-700 text-white">

        <h3 className="font-bold text-lg">
          {user?.name}
        </h3>

        <p className="text-sm opacity-90 capitalize">
          {user?.role}
        </p>

      </div>

      {/* Menu */}

      <div className="py-2">

        <Link
          to="/profile"
          className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 transition"
        >
          <FaUser />
          My Profile
        </Link>

        {user?.role === "citizen" && (
          <>
            <Link
              to="/citizen"
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 transition"
            >
              <FaHome />
              My Portal
            </Link>

            <Link
              to="/my-complaints"
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 transition"
            >
              <FaClipboardList />
              My Complaints
            </Link>
          </>
        )}

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-5 py-3 text-red-600 hover:bg-red-50 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>
  );
};

export default UserDropdown;