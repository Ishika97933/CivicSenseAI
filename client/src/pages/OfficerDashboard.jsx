import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getOfficerComplaints,
  updateComplaintStatus,
} from "../services/complaintService";

function OfficerDashboard() {

  const [complaints, setComplaints] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchComplaints();

  }, []);

  const fetchComplaints = async () => {

    try {

      const res = await getOfficerComplaints();

      setComplaints(res.complaints);

    } catch (error) {

      toast.error("Unable to load complaints");

    } finally {

      setLoading(false);

    }

  };

  const changeStatus = async (id, status) => {

    try {

      const res = await updateComplaintStatus(id, status);

      toast.success(res.message);

      fetchComplaints();

    } catch (error) {

      toast.error("Status Update Failed");

    }

  };

  if (loading) {

    return (

      <div className="pt-36 text-center">

        <h1 className="text-3xl font-bold">

          Loading...

        </h1>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-gray-100 pt-32 pb-10 px-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-orange-600 mb-8">

          Officer Dashboard

        </h1>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <table className="w-full">

            <thead className="bg-orange-600 text-white">

              <tr>

                <th className="p-4">
                  Citizen
                </th>

                <th className="p-4">
                  Complaint
                </th>

                <th className="p-4">
                  Category
                </th>

                <th className="p-4">
                  Status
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
                    colSpan="5"
                    className="text-center py-10 text-gray-500 text-lg"
                  >
                    No Complaints Assigned
                  </td>

                </tr>

              ) : (

                complaints.map((item) => (

                  <tr
                    key={item._id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-4 text-center">
                      {item.user?.name}
                    </td>

                    <td className="p-4">
                      {item.title}
                    </td>

                    <td className="text-center">
                      {item.category}
                    </td>

                    <td className="text-center">

                      <span
                        className={`px-3 py-1 rounded-full text-white

                        ${
                          item.status === "Pending"
                            ? "bg-yellow-500"
                            : item.status === "Assigned"
                            ? "bg-blue-600"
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

                      <select
                        value={item.status}
                        onChange={(e) =>
                          changeStatus(
                            item._id,
                            e.target.value
                          )
                        }
                        className="border rounded-lg p-2"
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Assigned">
                          Assigned
                        </option>

                        <option value="In Progress">
                          In Progress
                        </option>

                        <option value="Resolved">
                          Resolved
                        </option>

                        <option value="Rejected">
                          Rejected
                        </option>

                      </select>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default OfficerDashboard;