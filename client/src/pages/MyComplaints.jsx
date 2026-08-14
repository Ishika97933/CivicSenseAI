import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getMyComplaints,
  deleteComplaint,
} from "../services/complaintService";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);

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
      toast.error(
        error.response?.data?.message || "Delete Failed"
      );
    }
  };

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="pt-36 text-center">
        <h2 className="text-3xl font-bold">
          Loading Complaints...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-32 pb-10 px-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold text-blue-700">
            My Complaints
          </h1>

        </div>

        {/* TABLE */}

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-blue-700 text-white">

                <tr>

                  <th className="p-4 text-left">
                    Title
                  </th>

                  <th className="p-4">
                    Category
                  </th>

                  <th className="p-4">
                    Department
                  </th>

                  <th className="p-4">
                    Status
                  </th>

                  <th className="p-4">
                    Priority
                  </th>

                  <th className="p-4">
                    Date
                  </th>

                  <th className="p-4">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {complaints.length === 0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="text-center py-10 text-gray-500 text-lg"
                    >
                      No Complaints Found
                    </td>

                  </tr>

                ) : (

                  complaints.map((item) => (

                    <tr
                      key={item._id}
                      className="border-b hover:bg-gray-50 transition"
                    >

                      <td className="p-4 font-medium">
                        {item.title}
                      </td>

                      <td className="text-center">
                        {item.category}
                      </td>

                      <td className="text-center">
                        {item.department}
                      </td>

                      <td className="text-center">

                        <span
                          className={`px-3 py-1 rounded-full text-white text-sm ${item.status === "Pending"
                            ? "bg-yellow-500"
                            : item.status === "Assigned"
                              ? "bg-blue-500"
                              : item.status === "In Progress"
                                ? "bg-orange-500"
                                : item.status === "Resolved"
                                  ? "bg-green-600"
                                  : "bg-gray-600"
                            }`}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td className="text-center">
                        {item.priority}
                      </td>

                      <td className="text-center">
                        {new Date(
                          item.createdAt
                        ).toLocaleDateString()}
                      </td>

                      <td className="text-center">

                        <div className="flex justify-center gap-2">

                          <button
                            onClick={() => handleView(item)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg"
                          >
                            View
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(item._id)
                            }
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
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

        {/* ================= VIEW MODAL ================= */}

        {showModal && selectedComplaint && (

          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl shadow-2xl relative flex flex-col overflow-hidden">

              {/* Fixed Header */}
              <div className="sticky top-0 z-20 bg-white border-b px-8 py-5 flex items-center justify-between">

                <h2 className="text-3xl font-bold text-blue-700">
                  Complaint Details
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="text-3xl leading-none text-gray-600 hover:text-red-600 transition"
                >
                  ×
                </button>

              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto px-8 py-6">
                <div className="space-y-6">

                  {/* BASIC DETAILS */}

                  <div className="grid md:grid-cols-2 gap-4">

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-sm text-gray-500">
                        Title
                      </p>

                      <p className="font-semibold">
                        {selectedComplaint.title}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-sm text-gray-500">
                        Category
                      </p>

                      <p className="font-semibold">
                        {selectedComplaint.category}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-sm text-gray-500">
                        Department
                      </p>

                      <p className="font-semibold">
                        {selectedComplaint.department}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-sm text-gray-500">
                        Status
                      </p>

                      <p className="font-semibold">
                        {selectedComplaint.status}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-sm text-gray-500">
                        Priority
                      </p>

                      <p className="font-semibold">
                        {selectedComplaint.priority}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-sm text-gray-500">
                        Date
                      </p>

                      <p className="font-semibold">
                        {new Date(
                          selectedComplaint.createdAt
                        ).toLocaleString()}
                      </p>
                    </div>

                  </div>

                  {/* DESCRIPTION */}

                  <div>

                    <p className="text-sm font-semibold text-gray-500 mb-2">
                      Description
                    </p>

                    <div className="bg-gray-50 p-4 rounded-xl">
                      {selectedComplaint.description}
                    </div>

                  </div>

                  {/* ================= LOCATION ================= */}

                  <div>

                    <h3 className="text-xl font-bold text-blue-700 mb-4">
                      Location Details
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Latitude
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.latitude ??
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Longitude
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.longitude ??
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Country
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.country ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          State
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.state ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          District
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.district ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          City
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.city ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Ward
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.ward ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Pincode
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.pincode ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Locality
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.locality ||
                            "Not available"}
                        </p>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-500">
                          Street / Road
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.location?.street ||
                            "Not available"}
                        </p>
                      </div>

                    </div>

                    {/* FORMATTED ADDRESS */}

                    <div className="mt-4 bg-blue-50 p-4 rounded-xl">

                      <p className="text-sm text-gray-500">
                        Formatted Address
                      </p>

                      <p className="font-semibold">
                        {selectedComplaint.location?.formattedAddress ||
                          "Not available"}
                      </p>

                    </div>

                  </div>

                  {/* ================= CIVIC CONTEXT ================= */}

                  <div>

                    <h3 className="text-xl font-bold text-blue-700 mb-4">
                      Civic Context
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">

                      <div className="bg-green-50 p-4 rounded-xl">

                        <p className="text-sm text-gray-500">
                          Municipal Corporation
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.civicContext
                            ?.municipalCorporation ||
                            "Not available"}
                        </p>

                      </div>

                      <div className="bg-green-50 p-4 rounded-xl">

                        <p className="text-sm text-gray-500">
                          Ward Name
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.civicContext
                            ?.wardName ||
                            "Not available"}
                        </p>

                      </div>

                      <div className="bg-green-50 p-4 rounded-xl">

                        <p className="text-sm text-gray-500">
                          Relevant Department
                        </p>

                        <p className="font-semibold">
                          {selectedComplaint.civicContext
                            ?.relevantDepartment ||
                            selectedComplaint.department ||
                            "Not available"}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* ================= IMAGE ================= */}

                  {selectedComplaint.image && (

                    <div>

                      <h3 className="text-xl font-bold text-blue-700 mb-4">
                        Complaint Image
                      </h3>

                      <img
                        src={`http://localhost:5000${selectedComplaint.image}`}
                        alt="Complaint"
                        className="rounded-xl w-full max-h-96 object-cover"
                      />

                    </div>

                  )}

                </div>

              </div>

            </div>
          </div>
        )}

      </div>

    </div >
  );
}

export default MyComplaints;