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
      setComplaints(res.complaints || []);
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

  const getStatusStyles = (status) => {
    const styles = {
      Pending: "bg-amber-100 text-amber-800 border-amber-200",
      Assigned: "bg-blue-100 text-blue-800 border-blue-200",
      "In Progress": "bg-sky-100 text-sky-800 border-sky-200",
      Resolved: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Rejected: "bg-slate-100 text-slate-700 border-slate-200",
    };
    return styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total</p>
            </div>
            <p className="mt-3 text-3xl font-bold text-blue-700">
              {totalComplaints}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-amber-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Pending</p>
            </div>
            <p className="mt-3 text-3xl font-bold text-amber-600">
              {pendingComplaints}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sky-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">In Progress</p>
            </div>
            <p className="mt-3 text-3xl font-bold text-sky-600">
              {progressComplaints}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Resolved</p>
            </div>
            <p className="mt-3 text-3xl font-bold text-emerald-600">
              {resolvedComplaints}
            </p>
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-800">
              Recent Complaints
            </h2>
            <Link
              to="/my-complaints"
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View All
            </Link>
          </div>

          {complaints.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="text-slate-500 text-sm">No complaints found</p>
              <Link
                to="/complaint"
                className="inline-block mt-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-md hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
              >
                Report Complaint
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Title</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Department</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {complaints.slice(0, 5).map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-blue-50/40 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {item.title}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700">
                        {item.category}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusStyles(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-700">
                        {item.department}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Link
            to="/complaint"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-lg font-semibold relative">Report Complaint</h3>
            <p className="mt-1 text-sm text-blue-100 relative">
              Submit a new civic issue
            </p>
          </Link>

          <Link
            to="/my-complaints"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-lg font-semibold relative">My Complaints</h3>
            <p className="mt-1 text-sm text-emerald-100 relative">
              View all submitted complaints
            </p>
          </Link>

          <Link
            to="/profile"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-lg font-semibold relative">My Profile</h3>
            <p className="mt-1 text-sm text-violet-100 relative">
              Manage account details
            </p>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default CitizenDashboard;