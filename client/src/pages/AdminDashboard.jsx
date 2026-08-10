import { useEffect, useState } from "react";
import { getAdminStats } from "../services/adminService";
import {
  FaUsers,
  FaUserTie,
  FaClipboardList,
  FaClock,
  FaSpinner,
  FaCheckCircle,
  FaExclamationTriangle,
  FaMapMarkerAlt,
} from "react-icons/fa";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getAdminStats();
      setStats(res.stats);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 pt-28 pb-12 px-5">

      {/* ================= HEADER ================= */}

      <div className="max-w-7xl mx-auto mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Admin Portal
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor users, complaints and civic activity
        </p>

      </div>


      {/* ================= OVERVIEW ================= */}

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Total Users */}

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Total Users
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {stats?.users?.total || 0}
              </h2>
            </div>

            <FaUsers className="text-4xl text-blue-600" />

          </div>
        </div>


        {/* Citizens */}

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Citizens
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {stats?.users?.citizens || 0}
              </h2>
            </div>

            <FaUsers className="text-4xl text-green-600" />

          </div>
        </div>


        {/* Officers */}

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Officers
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {stats?.users?.officers || 0}
              </h2>
            </div>

            <FaUserTie className="text-4xl text-orange-600" />

          </div>
        </div>


        {/* Complaints */}

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500">
                Total Complaints
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {stats?.complaints?.total || 0}
              </h2>
            </div>

            <FaClipboardList className="text-4xl text-purple-600" />

          </div>
        </div>

      </div>


      {/* ================= COMPLAINT STATUS ================= */}

      <div className="max-w-7xl mx-auto mt-10">

        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Complaint Status
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">


          {/* Pending */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                <FaClock className="text-2xl text-yellow-600" />
              </div>

              <div>
                <p className="text-gray-500">
                  Pending
                </p>

                <h3 className="text-2xl font-bold text-gray-800">
                  {stats?.complaints?.pending || 0}
                </h3>
              </div>

            </div>

          </div>


          {/* In Progress */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <FaSpinner className="text-2xl text-blue-600" />
              </div>

              <div>
                <p className="text-gray-500">
                  In Progress
                </p>

                <h3 className="text-2xl font-bold text-gray-800">
                  {stats?.complaints?.inProgress || 0}
                </h3>
              </div>

            </div>

          </div>


          {/* Resolved */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <FaCheckCircle className="text-2xl text-green-600" />
              </div>

              <div>
                <p className="text-gray-500">
                  Resolved
                </p>

                <h3 className="text-2xl font-bold text-gray-800">
                  {stats?.complaints?.resolved || 0}
                </h3>
              </div>

            </div>

          </div>


          {/* High Priority */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                <FaExclamationTriangle className="text-2xl text-red-600" />
              </div>

              <div>
                <p className="text-gray-500">
                  High Priority
                </p>

                <h3 className="text-2xl font-bold text-gray-800">
                  {stats?.priority?.high || 0}
                </h3>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= ANALYTICS ================= */}

      <div className="max-w-7xl mx-auto mt-10">

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Complaint Analytics
            </h2>

            <p className="text-gray-500 mt-1">
              Analyze complaints by department and status
            </p>
          </div>

        </div>


        <div className="grid lg:grid-cols-2 gap-6">


          {/* Department Chart */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h3 className="text-xl font-bold text-gray-800">
              Complaints by Department
            </h3>

            <div className="h-72 flex items-center justify-center">

              <div className="text-center">

                <FaClipboardList className="text-6xl text-gray-300 mx-auto mb-4" />

                <p className="text-gray-500">
                  Department analytics will appear here
                </p>

              </div>

            </div>

          </div>


          {/* Status Chart */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h3 className="text-xl font-bold text-gray-800">
              Complaint Distribution
            </h3>

            <div className="h-72 flex items-center justify-center">

              <div className="text-center">

                <FaCheckCircle className="text-6xl text-gray-300 mx-auto mb-4" />

                <p className="text-gray-500">
                  Status analytics will appear here
                </p>

              </div>

            </div>

          </div>


          {/* Complaint Trend */}

          <div className="bg-white rounded-2xl shadow-lg p-6 lg:col-span-2">

            <h3 className="text-xl font-bold text-gray-800">
              Complaint Trend
            </h3>

            <div className="h-72 flex items-center justify-center">

              <div className="text-center">

                <FaClock className="text-6xl text-gray-300 mx-auto mb-4" />

                <p className="text-gray-500">
                  Complaint trend will appear here
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= MAP ================= */}

      <div className="max-w-7xl mx-auto mt-10">

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="p-6">

            <h2 className="text-2xl font-bold text-gray-800">
              Complaint Map
            </h2>

            <p className="text-gray-500 mt-1">
              View complaint locations across the city
            </p>

          </div>


          {/* Map Placeholder */}

          <div className="h-[400px] bg-gray-100 flex items-center justify-center">

            <div className="text-center">

              <FaMapMarkerAlt className="text-6xl text-blue-600 mx-auto mb-4" />

              <h3 className="text-xl font-semibold text-gray-700">
                Complaint Map
              </h3>

              <p className="text-gray-500 mt-2">
                Interactive map will be connected with complaint locations
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* ================= RECENT COMPLAINTS ================= */}

      <div className="max-w-7xl mx-auto mt-10">

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="p-6">

            <h2 className="text-2xl font-bold text-gray-800">
              Recent Complaints
            </h2>

            <p className="text-gray-500 mt-1">
              Latest complaints submitted by citizens
            </p>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left px-6 py-4 text-gray-600">
                    Complaint
                  </th>

                  <th className="text-left px-6 py-4 text-gray-600">
                    Citizen
                  </th>

                  <th className="text-left px-6 py-4 text-gray-600">
                    Department
                  </th>

                  <th className="text-left px-6 py-4 text-gray-600">
                    Priority
                  </th>

                  <th className="text-left px-6 py-4 text-gray-600">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr>

                  <td
                    colSpan="5"
                    className="text-center py-12 text-gray-500"
                  >
                    No complaints available
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;