import { useEffect, useState } from "react";
import { getMyComplaints } from "../services/complaintService";
import toast from "react-hot-toast";
import { deleteComplaint } from "../services/complaintService";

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

      setComplaints(res.complaints);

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

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold text-blue-700">

            My Complaints

          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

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
                        className={`px-3 py-1 rounded-full text-white text-sm

                        ${
                          item.status === "Pending"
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
                      {new Date(item.createdAt).toLocaleDateString()}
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
    onClick={() => handleDelete(item._id)}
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

        {showModal && selectedComplaint && (

<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

<div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-8 relative">

<button
onClick={() => setShowModal(false)}
className="absolute top-5 right-6 text-3xl"
>

×

</button>

<h2 className="text-3xl font-bold text-blue-700 mb-6">

Complaint Details

</h2>

<div className="space-y-4">

<p>

<b>Title :</b>

{selectedComplaint.title}

</p>

<p>

<b>Description :</b>

{selectedComplaint.description}

</p>

<p>

<b>Category :</b>

{selectedComplaint.category}

</p>

<p>

<b>Department :</b>

{selectedComplaint.department}

</p>

<p>

<b>Location :</b>

{selectedComplaint.location}

</p>

<p>

<b>Status :</b>

{selectedComplaint.status}

</p>

<p>

<b>Priority :</b>

{selectedComplaint.priority}

</p>

<p>

<b>Date :</b>

{new Date(selectedComplaint.createdAt).toLocaleString()}

</p>

{selectedComplaint.image && (

<img
src={`http://localhost:5000${selectedComplaint.image}`}
alt="Complaint"
className="rounded-xl mt-5 w-full h-72 object-cover"
/>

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