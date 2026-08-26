import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getOfficerComplaints,
  updateComplaintStatus,
} from "../services/complaintService";

function OfficerDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchComplaints();
  }, [priorityFilter, statusFilter]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await getOfficerComplaints({
        priority: priorityFilter,
        status: statusFilter,
      });
      setComplaints(res.complaints || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load complaints"
      );
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      const res = await updateComplaintStatus(id, status);
      toast.success(res.message);
      fetchComplaints();

      if (selectedComplaint?._id === id) {
        setSelectedComplaint({
          ...selectedComplaint,
          status,
        });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Status Update Failed"
      );
    }
  };

  const pending = complaints.filter((item) => item.status === "Pending").length;
  const inProgress = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;
  const resolved = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  const getStatusStyles = (status) => {
    const styles = {
      Pending: "bg-amber-50 text-amber-700 border-amber-200",
      Assigned: "bg-blue-50 text-blue-700 border-blue-200",
      "In Progress": "bg-orange-50 text-orange-700 border-orange-200",
      Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
      Rejected: "bg-slate-100 text-slate-600 border-slate-200",
    };
    return styles[status] || "bg-slate-100 text-slate-600 border-slate-200";
  };

  const getPriorityStyles = (priority) => {
    const styles = {
      High: "bg-red-50 text-red-700 border-red-200",
      Medium: "bg-amber-50 text-amber-700 border-amber-200",
      Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
    };
    return styles[priority] || "bg-slate-100 text-slate-600 border-slate-200";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-9 w-9 animate-spin rounded-full border-[3px] border-solid border-orange-500 border-r-transparent"></div>
          <p className="mt-3 text-sm font-medium text-slate-600">
            Loading complaints...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Total
            </p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">
              {complaints.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Pending
            </p>
            <p className="mt-1 text-2xl font-semibold text-amber-600">
              {pending}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              In Progress
            </p>
            <p className="mt-1 text-2xl font-semibold text-orange-600">
              {inProgress}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Resolved
            </p>
            <p className="mt-1 text-2xl font-semibold text-emerald-600">
              {resolved}
            </p>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Header + Filters in one row */}
          <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900">
              Department Complaints
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>

              {(priorityFilter !== "All" || statusFilter !== "All") && (
                <button
                  onClick={() => {
                    setPriorityFilter("All");
                    setStatusFilter("All");
                  }}
                  className="text-sm font-medium text-orange-600 hover:text-orange-700"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Citizen</th>
                  <th className="px-5 py-3">Complaint</th>
                  <th className="px-5 py-3 text-center">Category</th>
                  <th className="px-5 py-3 text-center">Priority</th>
                  <th className="px-5 py-3 text-center">Status</th>
                  <th className="px-5 py-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {complaints.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-14 text-center text-slate-500"
                    >
                      No complaints found
                    </td>
                  </tr>
                ) : (
                  complaints.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900">
                          {item.user?.name || "Unknown"}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.user?.email || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-3.5 max-w-[220px]">
                        <p className="font-medium text-slate-900 truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {item.location?.city ||
                            item.location?.formattedAddress ||
                            "—"}
                        </p>
                      </td>

                      <td className="px-5 py-3.5 text-center text-slate-700">
                        {item.category}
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

                      <td className="px-5 py-3.5 text-center">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusStyles(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedComplaint(item)}
                            className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
                          >
                            View
                          </button>

                          <select
                            value={item.status}
                            onChange={(e) =>
                              changeStatus(item._id, e.target.value)
                            }
                            className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-700 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Assigned">Assigned</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {selectedComplaint && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"
              onClick={() => setSelectedComplaint(null)}
            />

            <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-xl shadow-xl flex flex-col overflow-hidden">
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
                <h3 className="text-base font-semibold text-slate-900">
                  Complaint Details
                </h3>
                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto px-5 py-4 space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Citizen</p>
                    <p className="mt-0.5 font-medium text-slate-900">
                      {selectedComplaint.user?.name || "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <p className="mt-0.5 text-slate-800">
                      {selectedComplaint.user?.email || "—"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">Title</p>
                  <p className="mt-0.5 font-medium text-slate-900">
                    {selectedComplaint.title}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">Description</p>
                  <p className="mt-0.5 text-slate-700 leading-relaxed">
                    {selectedComplaint.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Category</p>
                    <p className="mt-0.5 text-slate-800">{selectedComplaint.category}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Department</p>
                    <p className="mt-0.5 text-slate-800">{selectedComplaint.department}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Priority</p>
                    <span
                      className={`mt-0.5 inline-flex rounded-full border px-2 py-0.5 text-xs font-medium ${getPriorityStyles(
                        selectedComplaint.priority
                      )}`}
                    >
                      {selectedComplaint.priority}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Status</p>
                    <span
                      className={`mt-0.5 inline-flex rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusStyles(
                        selectedComplaint.status
                      )}`}
                    >
                      {selectedComplaint.status}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-500 mb-1">Location</p>
                  <p className="text-slate-800">
                    {selectedComplaint.location?.formattedAddress ||
                      selectedComplaint.location?.city ||
                      "Not Available"}
                  </p>

                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-sm">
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

                  {selectedComplaint.civicContext?.municipalCorporation && (
                    <p className="mt-2">
                      <span className="text-slate-500">Municipal Corporation:</span>{" "}
                      {selectedComplaint.civicContext.municipalCorporation}
                    </p>
                  )}
                </div>

                {selectedComplaint.image && (
                  <div className="pt-1">
                    <p className="text-xs font-medium text-slate-500 mb-1.5">
                      Attached Image
                    </p>
                    <img
                      src={`http://localhost:5000${selectedComplaint.image}`}
                      alt="Complaint"
                      className="w-full h-56 object-cover rounded-lg border border-slate-200"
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

export default OfficerDashboard;