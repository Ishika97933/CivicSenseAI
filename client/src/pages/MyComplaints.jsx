import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import {
  getMyComplaints,
  deleteComplaint,
} from "../services/complaintService";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await getMyComplaints();
      setComplaints(res.complaints || []);
    } catch (error) {
      toast.error("Unable to load complaints");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );
    if (!confirmDelete) return;

    try {
      const res = await deleteComplaint(id);
      toast.success(res.message);
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete Failed");
    }
  };

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
    setShowModal(true);
  };

  // Client-side filtering
  const filteredComplaints = complaints.filter((item) => {
    const statusMatch =
      statusFilter === "All" || item.status === statusFilter;
    const priorityMatch =
      priorityFilter === "All" || item.priority === priorityFilter;
    return statusMatch && priorityMatch;
  });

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

  const getPriorityStyles = (priority) => {
    const styles = {
      High: "bg-red-100 text-red-800 border-red-200",
      Medium: "bg-amber-100 text-amber-800 border-amber-200",
      Low: "bg-emerald-100 text-emerald-800 border-emerald-200",
    };
    return styles[priority] || "bg-slate-100 text-slate-700 border-slate-200";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-9 w-9 animate-spin rounded-full border-[3px] border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-3 text-sm font-medium text-slate-600">
            Loading complaints...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Table Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          {/* Header + Filters */}
          <div className="px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-800">
              My Complaints
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              {(statusFilter !== "All" || priorityFilter !== "All") && (
                <button
                  onClick={() => {
                    setStatusFilter("All");
                    setPriorityFilter("All");
                  }}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Clear
                </button>
              )}

              <Link
                to="/complaint"
                className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                + New Complaint
              </Link>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Title</th>
                  <th className="px-5 py-3 text-center">Category</th>
                  <th className="px-5 py-3 text-center">Department</th>
                  <th className="px-5 py-3 text-center">Status</th>
                  <th className="px-5 py-3 text-center">Priority</th>
                  <th className="px-5 py-3 text-center">Date</th>
                  <th className="px-5 py-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredComplaints.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-14 text-center text-slate-500"
                    >
                      No complaints found
                    </td>
                  </tr>
                ) : (
                  filteredComplaints.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-blue-50/40 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-900 max-w-[200px] truncate">
                        {item.title}
                      </td>

                      <td className="px-5 py-3.5 text-center text-slate-700">
                        {item.category}
                      </td>

                      <td className="px-5 py-3.5 text-center text-slate-700">
                        {item.department}
                      </td>

                      <td className="px-5 py-3.5 text-center">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusStyles(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-center">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getPriorityStyles(
                            item.priority
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-center text-slate-600">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleView(item)}
                            className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="rounded-md bg-red-50 border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* View Modal */}
        {showModal && selectedComplaint && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
              onClick={() => setShowModal(false)}
            />

            <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <h3 className="text-base font-semibold text-slate-800">
                  Complaint Details
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-600"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto px-5 py-4 space-y-5 text-sm">
                {/* Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Title</p>
                    <p className="mt-0.5 font-medium text-slate-900">
                      {selectedComplaint.title}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Category</p>
                    <p className="mt-0.5 text-slate-800">
                      {selectedComplaint.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Department</p>
                    <p className="mt-0.5 text-slate-800">
                      {selectedComplaint.department}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Date</p>
                    <p className="mt-0.5 text-slate-800">
                      {new Date(selectedComplaint.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Status</p>
                    <span
                      className={`mt-0.5 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusStyles(
                        selectedComplaint.status
                      )}`}
                    >
                      {selectedComplaint.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Priority</p>
                    <span
                      className={`mt-0.5 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${getPriorityStyles(
                        selectedComplaint.priority
                      )}`}
                    >
                      {selectedComplaint.priority}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Description
                  </p>
                  <p className="text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-3">
                    {selectedComplaint.description}
                  </p>
                </div>

                {/* Location */}
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    Location
                  </p>
                  <p className="text-slate-800 mb-2">
                    {selectedComplaint.location?.formattedAddress ||
                      "Not available"}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5">
                    {selectedComplaint.location?.state && (
                      <p>
                        <span className="text-slate-500">State:</span>{" "}
                        {selectedComplaint.location.state}
                      </p>
                    )}
                    {selectedComplaint.location?.district && (
                      <p>
                        <span className="text-slate-500">District:</span>{" "}
                        {selectedComplaint.location.district}
                      </p>
                    )}
                    {selectedComplaint.location?.city && (
                      <p>
                        <span className="text-slate-500">City:</span>{" "}
                        {selectedComplaint.location.city}
                      </p>
                    )}
                    {selectedComplaint.location?.pincode && (
                      <p>
                        <span className="text-slate-500">Pincode:</span>{" "}
                        {selectedComplaint.location.pincode}
                      </p>
                    )}
                    {selectedComplaint.location?.locality && (
                      <p>
                        <span className="text-slate-500">Locality:</span>{" "}
                        {selectedComplaint.location.locality}
                      </p>
                    )}
                    {selectedComplaint.location?.street && (
                      <p>
                        <span className="text-slate-500">Street:</span>{" "}
                        {selectedComplaint.location.street}
                      </p>
                    )}
                    {selectedComplaint.latitude != null && (
                      <p>
                        <span className="text-slate-500">Lat:</span>{" "}
                        {selectedComplaint.latitude}
                      </p>
                    )}
                    {selectedComplaint.longitude != null && (
                      <p>
                        <span className="text-slate-500">Lng:</span>{" "}
                        {selectedComplaint.longitude}
                      </p>
                    )}
                  </div>
                </div>

                {/* Civic Context */}
                {(selectedComplaint.civicContext?.municipalCorporation ||
                  selectedComplaint.civicContext?.wardName) && (
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-xs font-medium text-slate-500 mb-2">
                      Civic Context
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedComplaint.civicContext?.municipalCorporation && (
                        <p>
                          <span className="text-slate-500">Municipal Corp:</span>{" "}
                          {selectedComplaint.civicContext.municipalCorporation}
                        </p>
                      )}
                      {selectedComplaint.civicContext?.wardName && (
                        <p>
                          <span className="text-slate-500">Ward:</span>{" "}
                          {selectedComplaint.civicContext.wardName}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Image */}
                {selectedComplaint.image && (
                  <div className="pt-2">
                    <p className="text-xs font-medium text-slate-500 mb-1.5">
                      Attached Image
                    </p>
                    <img
                      src={`http://localhost:5000${selectedComplaint.image}`}
                      alt="Complaint"
                      className="w-full h-56 object-cover rounded-xl border border-slate-200"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyComplaints;