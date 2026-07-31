import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyComplaints } from "../services/complaintService";
import { Link } from "react-router-dom";

const CitizenDashboard = () => {

  const { user } = useAuth();

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      const res = await getMyComplaints();
      setComplaints(res.complaints);
    } catch (error) {
      console.log(error);
    }
  };

  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const progressComplaints = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolvedComplaints = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100 pt-28 pb-10 px-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-blue-700">
          Welcome, {user?.name}
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500">Total Complaints</h3>

            <h1 className="text-4xl font-bold text-blue-700 mt-3">
              {totalComplaints}
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500">Pending</h3>

            <h1 className="text-4xl font-bold text-yellow-500 mt-3">
              {pendingComplaints}
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500">In Progress</h3>

            <h1 className="text-4xl font-bold text-blue-500 mt-3">
              {progressComplaints}
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-gray-500">Resolved</h3>

            <h1 className="text-4xl font-bold text-green-600 mt-3">
              {resolvedComplaints}
            </h1>
          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mt-10">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Recent Complaints
            </h2>

            <Link
              to="/my-complaints"
              className="text-blue-700 font-semibold hover:underline"
            >
              View All
            </Link>

          </div>

          {complaints.length === 0 ? (

            <div className="text-center py-10">

              <h3 className="text-xl font-semibold text-gray-500">
                No Complaints Found
              </h3>

              <Link
                to="/complaint"
                className="inline-block mt-5 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl"
              >
                Report Complaint
              </Link>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b">

                    <th className="text-left py-3">Title</th>
                    <th className="text-left py-3">Category</th>
                    <th className="text-left py-3">Status</th>
                    <th className="text-left py-3">Department</th>

                  </tr>

                </thead>

                <tbody>

                  {complaints.slice(0, 5).map((item) => (

                    <tr
                      key={item._id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="py-4">
                        {item.title}
                      </td>

                      <td>{item.category}</td>

                      <td>

                        <span
                          className={`px-3 py-1 rounded-full text-white text-sm ${item.status === "Pending"
                            ? "bg-yellow-500"
                            : item.status === "In Progress"
                              ? "bg-blue-600"
                              : "bg-green-600"
                            }`}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td>{item.department}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-6">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <Link
              to="/complaint"
              className="bg-blue-700 hover:bg-blue-800 text-white rounded-2xl p-8 text-center shadow-lg transition"
            >
              <h3 className="text-2xl font-bold">
                Report Complaint
              </h3>

              <p className="mt-2 text-blue-100">
                Submit a new civic complaint
              </p>
            </Link>

            <Link
              to="/my-complaints"
              className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-8 text-center shadow-lg transition"
            >
              <h3 className="text-2xl font-bold">
                My Complaints
              </h3>

              <p className="mt-2 text-green-100">
                View all submitted complaints
              </p>
            </Link>

            <Link
              to="/profile"
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-2xl p-8 text-center shadow-lg transition"
            >
              <h3 className="text-2xl font-bold">
                My Profile
              </h3>

              <p className="mt-2 text-purple-100">
                Manage your account
              </p>
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CitizenDashboard;