import { useEffect, useState } from "react";
import {
  FaUsers,
  FaUserTie,
  FaUserCheck,
  FaClipboardList,
  FaClock,
  FaTasks,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

import { getAdminStats } from "../services/adminService";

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
      console.log("Admin Stats Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= STATUS DATA =================

  const statusData = stats
    ? [
      {
        name: "Pending",
        value: stats.complaints.pending || 0,
      },
      {
        name: "Assigned",
        value: stats.complaints.assigned || 0,
      },
      {
        name: "In Progress",
        value: stats.complaints.inProgress || 0,
      },
      {
        name: "Resolved",
        value: stats.complaints.resolved || 0,
      },
      {
        name: "Rejected",
        value: stats.complaints.rejected || 0,
      },
    ]
    : [];

  const trendData =
    stats?.trend?.map((item) => ({
      name: `${item.month}/${item.year}`,
      complaints: item.count,
    })) || [];

  // ================= BLUE COLORS =================

  const blueColors = [
    "#2563eb",
    "#3b82f6",
    "#60a5fa",
    "#1d4ed8",
    "#93c5fd",
  ];

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-gray-600 font-medium">
            Loading Admin Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-28 pb-12 px-5">

      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}

        <div className="mb-8">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Monitor users, complaints and overall system performance.
          </p>

        </div>


        {/* ================= STAT CARDS ================= */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">


          {/* Total Users */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Total Users
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.users?.total || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaUsers className="text-blue-600 text-xl" />

              </div>

            </div>

          </div>


          {/* Citizens */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Citizens
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.users?.citizens || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaUserCheck className="text-blue-500 text-xl" />

              </div>

            </div>

          </div>


          {/* Officers */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-400">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Officers
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.users?.officers || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaUserTie className="text-blue-400 text-xl" />

              </div>

            </div>

          </div>


          {/* Total Complaints */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-700">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Total Complaints
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.complaints?.total || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaClipboardList className="text-blue-700 text-xl" />

              </div>

            </div>

          </div>


          {/* Pending */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-300">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Pending
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.complaints?.pending || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">

                <FaClock className="text-blue-300 text-xl" />

              </div>

            </div>

          </div>


          {/* In Progress */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  In Progress
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.complaints?.inProgress || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaTasks className="text-blue-500 text-xl" />

              </div>

            </div>

          </div>


          {/* Resolved */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  Resolved
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.complaints?.resolved || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaCheckCircle className="text-blue-600 text-xl" />

              </div>

            </div>

          </div>


          {/* High Priority */}

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-800">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 font-medium">
                  High Priority
                </p>

                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                  {stats?.priority?.high || 0}
                </h2>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                <FaExclamationTriangle className="text-blue-800 text-xl" />

              </div>

            </div>

          </div>

        </div>


        {/* ================= ANALYTICS ================= */}

        <div className="grid lg:grid-cols-2 gap-6 mt-8">


          {/* ================= DEPARTMENT CHART ================= */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="mb-5">

              <h2 className="text-xl font-bold text-gray-800">
                Complaints by Department
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Number of complaints received by each department
              </p>

            </div>

            <div className="h-80">

              {stats?.departments?.length > 0 ? (

                <ResponsiveContainer width="100%" height="100%">

                  <BarChart
                    data={stats.departments}
                    margin={{
                      top: 10,
                      right: 20,
                      left: 0,
                      bottom: 25,
                    }}
                    barCategoryGap="25%"
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#dbeafe"
                    />

                    <XAxis
                      dataKey="_id"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fontSize: 12,
                        fill: "#475569",
                      }}
                      interval={0}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fontSize: 12,
                        fill: "#475569",
                      }}
                    />

                    <Tooltip
                      cursor={{
                        fill: "#eff6ff",
                      }}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #dbeafe",
                        boxShadow:
                          "0 10px 25px rgba(0,0,0,0.08)",
                      }}
                    />

                    <Bar
                      dataKey="count"
                      name="Complaints"
                      fill="#2563eb"
                      radius={[8, 8, 0, 0]}
                      barSize={42}
                    />

                  </BarChart>

                </ResponsiveContainer>

              ) : (

                <div className="h-full flex items-center justify-center">

                  <p className="text-gray-500">
                    No department data available
                  </p>

                </div>

              )}

            </div>

          </div>


          {/* ================= STATUS DISTRIBUTION ================= */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="mb-5">

              <h2 className="text-xl font-bold text-gray-800">
                Complaint Status Distribution
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Complaints grouped by their current status
              </p>

            </div>

            <div className="h-80">

              {statusData.some((item) => item.value > 0) ? (

                <ResponsiveContainer width="100%" height="100%">

                  <PieChart>

                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="45%"
                      innerRadius={70}
                      outerRadius={105}
                      paddingAngle={3}
                      dataKey="value"
                      nameKey="name"
                    >

                      {statusData.map((entry, index) => (

                        <Cell
                          key={`cell-${index}`}
                          fill={blueColors[index % blueColors.length]}
                        />

                      ))}

                    </Pie>

                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #dbeafe",
                        boxShadow:
                          "0 10px 25px rgba(0,0,0,0.08)",
                      }}
                    />

                    <Legend
                      verticalAlign="bottom"
                      height={36}
                    />

                  </PieChart>

                </ResponsiveContainer>

              ) : (

                <div className="h-full flex items-center justify-center">

                  <p className="text-gray-500">
                    No complaint status data available
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

        {/* ================= COMPLAINT TREND ================= */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">

          <div className="mb-5">

            <h2 className="text-xl font-bold text-gray-800">
              Complaint Trend
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Monthly complaint registration trend
            </p>

          </div>

          <div className="h-80">

            {trendData.length > 0 ? (

              <ResponsiveContainer width="100%" height="100%">

                <LineChart
                  data={trendData}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 0,
                    bottom: 10,
                  }}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#dbeafe"
                  />

                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fill: "#475569",
                    }}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fill: "#475569",
                    }}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #dbeafe",
                      boxShadow:
                        "0 10px 25px rgba(0,0,0,0.08)",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="complaints"
                    name="Complaints"
                    stroke="#2563eb"
                    strokeWidth={4}
                    dot={{
                      r: 5,
                      fill: "#2563eb",
                    }}
                    activeDot={{
                      r: 7,
                    }}
                  />

                </LineChart>

              </ResponsiveContainer>

            ) : (

              <div className="h-full flex items-center justify-center">

                <p className="text-gray-500">
                  No complaint trend data available
                </p>

              </div>

            )}

          </div>

        </div>


        {/* ================= PRIORITY SUMMARY ================= */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">

          <div className="mb-5">

            <h2 className="text-xl font-bold text-gray-800">
              Complaint Priority Overview
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Distribution of complaints according to priority
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-5">


            {/* High */}

            <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">

              <p className="text-sm text-gray-500">
                High Priority
              </p>

              <h3 className="text-3xl font-bold text-blue-800 mt-2">
                {stats?.priority?.high || 0}
              </h3>

            </div>


            {/* Medium */}

            <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">

              <p className="text-sm text-gray-500">
                Medium Priority
              </p>

              <h3 className="text-3xl font-bold text-blue-600 mt-2">
                {stats?.priority?.medium || 0}
              </h3>

            </div>


            {/* Low */}

            <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">

              <p className="text-sm text-gray-500">
                Low Priority
              </p>

              <h3 className="text-3xl font-bold text-blue-400 mt-2">
                {stats?.priority?.low || 0}
              </h3>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;