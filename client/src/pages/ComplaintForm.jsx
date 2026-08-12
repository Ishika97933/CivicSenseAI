import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createComplaint } from "../services/complaintService";

function ComplaintForm() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    image: null,
  });

  const [coordinates, setCoordinates] = useState({
    latitude: null,
    longitude: null,
  });

  // ================= HANDLE INPUT CHANGE =================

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

  // ================= GET CURRENT LOCATION =================

  const getMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Location is not supported by your browser");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setCoordinates({
          latitude,
          longitude,
        });

        toast.success("Location captured successfully");

        setLocationLoading(false);
      },

      (error) => {
        console.log(error);

        toast.error(
          "Unable to get location. Please allow location permission."
        );

        setLocationLoading(false);
      }
    );
  };

  // ================= SUBMIT COMPLAINT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("location", formData.location);

      // Send coordinates
      if (coordinates.latitude !== null) {
        data.append("latitude", coordinates.latitude);
      }

      if (coordinates.longitude !== null) {
        data.append("longitude", coordinates.longitude);
      }

      // Send image
      if (formData.image) {
        data.append("image", formData.image);
      }

      const res = await createComplaint(data);

      toast.success(res.message);

      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        location: "",
        image: null,
      });

      // Reset coordinates
      setCoordinates({
        latitude: null,
        longitude: null,
      });

      // Go to complaints page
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

        {/* ================= HEADER ================= */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-700">
            Register Civic Complaint
          </h1>

          <p className="text-gray-500 mt-3">
            Submit your complaint with complete details.
          </p>

        </div>

        {/* ================= FORM ================= */}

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

              <option value="">
                Select Category
              </option>

              <option value="Road">
                Road
              </option>

              <option value="Water">
                Water
              </option>

              <option value="Electricity">
                Electricity
              </option>

              <option value="Garbage">
                Garbage
              </option>

            </select>

          </div>

          {/* ================= LOCATION ================= */}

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

            {/* Use My Location Button */}

            <button
              type="button"
              onClick={getMyLocation}
              disabled={locationLoading}
              className="mt-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-5 py-2.5 rounded-xl font-semibold transition"
            >

              {locationLoading
                ? "Getting Location..."
                : "📍 Use My Location"}

            </button>

            {/* Coordinates */}

            {coordinates.latitude !== null &&
              coordinates.longitude !== null && (

                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">

                  <p className="text-blue-800 font-semibold mb-2">
                    📍 Location Captured
                  </p>

                  <div className="grid md:grid-cols-2 gap-3">

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-gray-500">
                        Latitude
                      </p>

                      <p className="font-semibold text-gray-800">
                        {coordinates.latitude.toFixed(6)}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3">
                      <p className="text-xs text-gray-500">
                        Longitude
                      </p>

                      <p className="font-semibold text-gray-800">
                        {coordinates.longitude.toFixed(6)}
                      </p>
                    </div>

                  </div>

                </div>

              )}

          </div>

          {/* ================= IMAGE UPLOAD ================= */}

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

          {/* ================= SUBMIT BUTTON ================= */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-gray-400 text-white py-4 rounded-xl text-lg font-semibold transition"
          >

            {loading
              ? "Submitting..."
              : "Submit Complaint"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default ComplaintForm;