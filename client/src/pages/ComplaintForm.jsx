import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createComplaint } from "../services/complaintService";

function ComplaintForm() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    image: null,
  });

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({
        ...formData,
        image: files[0],
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("location", formData.location);

      if (formData.image) {
        data.append("image", formData.image);
      }

      const res = await createComplaint(data);

      toast.success(res.message);
      

      setFormData({
        title: "",
        description: "",
        category: "",
        location: "",
        image: null,
      });

      setTimeout(() => {
  navigate("/my-complaints");
}, 1500);

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Complaint Submission Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 pt-28 pb-10 px-4">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-700">
            Register Civic Complaint
          </h1>

          <p className="text-gray-500 mt-3">
            Submit your complaint with complete details.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
                    {/* Complaint Title */}

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Complaint Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter Complaint Title"
              className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              required
            />

          </div>

          {/* Description */}

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your complaint..."
              className="w-full border rounded-xl p-4 outline-none resize-none focus:border-blue-600"
              required
            />

          </div>

          {/* Category */}

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              required
            >
              <option value="">Select Category</option>
              <option value="Road">Road</option>
              <option value="Water">Water</option>
              <option value="Electricity">Electricity</option>
              <option value="Garbage">Garbage</option>
            </select>

          </div>

          {/* Location */}

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter Complaint Location"
              className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              required
            />

          </div>

          {/* Image Upload */}

          <div>

            <label className="block mb-2 font-semibold text-gray-700">
              Upload Image (Optional)
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
            />

          </div>

          {/* Submit Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl text-lg font-semibold transition"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default ComplaintForm;