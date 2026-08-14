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

  const [locationData, setLocationData] = useState({
    country: "",
    state: "",
    district: "",
    city: "",
    ward: "",
    pincode: "",
    locality: "",
    street: "",
    formattedAddress: "",
  });

  const [civicContext, setCivicContext] = useState({
    municipalCorporation: "",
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
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setCoordinates({
          latitude,
          longitude,
        });

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`,
            {
              headers: {
                "Accept-Language": "en",
              },
            }
          );

          const result = await response.json();

          const address = result.address || {};

          setLocationData({
            country: address.country || "",
            state: address.state || "",
            district:
              address.state_district ||
              address.district ||
              "",
            city:
              address.city ||
              address.town ||
              address.village ||
              "",
            ward: address.ward || "",
            pincode: address.postcode || "",
            locality:
              address.suburb ||
              address.neighbourhood ||
              "",
            street: address.road || "",
            formattedAddress: result.display_name || "",
          });

          setCivicContext({
            municipalCorporation:
              address.municipality ||
              address.city_district ||
              "",
          });

          toast.success("Location details fetched successfully");

        } catch (error) {
          console.log(error);
          toast.error("Unable to fetch address details");
        }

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
      data.append("locationData", JSON.stringify(locationData));

      data.append("civicContext", JSON.stringify(civicContext));

      if (
        coordinates.latitude !== null &&
        coordinates.longitude !== null &&
        Number.isFinite(Number(coordinates.latitude)) &&
        Number.isFinite(Number(coordinates.longitude))
      ) {
        data.append(
          "latitude",
          String(coordinates.latitude)
        );

        data.append(
          "longitude",
          String(coordinates.longitude)
        );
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

            {/* Manual Location */}

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter Complaint Location"
              className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              required
            />

            {/* Use My Location */}

            <button
              type="button"
              onClick={getMyLocation}
              disabled={locationLoading}
              className="mt-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-5 py-2.5 rounded-xl font-semibold transition"
            >
              {locationLoading
                ? "Fetching Location..."
                : "📍 Use My Location"}
            </button>

            {/* Coordinates */}

            {coordinates.latitude !== null && (
              <div className="mt-5">

                <h3 className="font-bold text-blue-700 mb-3">
                  📍 Current Location
                </h3>

                <div className="grid md:grid-cols-2 gap-4">

                  <div>
                    <label className="text-sm font-semibold text-gray-600">
                      Latitude
                    </label>

                    <input
                      value={coordinates.latitude}
                      readOnly
                      className="w-full border rounded-xl p-3 bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-600">
                      Longitude
                    </label>

                    <input
                      value={coordinates.longitude}
                      readOnly
                      className="w-full border rounded-xl p-3 bg-gray-100"
                    />
                  </div>

                </div>

              </div>
            )}

            {/* Fetched Address Details */}

            {coordinates.latitude !== null && (
              <div className="mt-5 bg-blue-50 border border-blue-200 rounded-2xl p-5">

                <h3 className="font-bold text-blue-700 text-lg mb-4">
                  📍 Location Details
                </h3>

                <div className="grid md:grid-cols-2 gap-4">

                  <input
                    value={locationData.country}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        country: e.target.value,
                      })
                    }
                    placeholder="Country"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.state}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        state: e.target.value,
                      })
                    }
                    placeholder="State"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.district}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        district: e.target.value,
                      })
                    }
                    placeholder="District"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.city}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        city: e.target.value,
                      })
                    }
                    placeholder="City"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.ward}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        ward: e.target.value,
                      })
                    }
                    placeholder="Ward"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.pincode}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        pincode: e.target.value,
                      })
                    }
                    placeholder="Pincode"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.locality}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        locality: e.target.value,
                      })
                    }
                    placeholder="Locality"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={locationData.street}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        street: e.target.value,
                      })
                    }
                    placeholder="Street / Road"
                    className="border rounded-xl p-3"
                  />

                  <input
                    value={civicContext.municipalCorporation}
                    onChange={(e) =>
                      setCivicContext({
                        ...civicContext,
                        municipalCorporation: e.target.value,
                      })
                    }
                    placeholder="Municipal Corporation"
                    className="border rounded-xl p-3"
                  />

                </div>

                {/* Formatted Address */}

                <div className="mt-4">

                  <label className="text-sm font-semibold text-gray-600">
                    Formatted Address
                  </label>

                  <textarea
                    value={locationData.formattedAddress}
                    onChange={(e) =>
                      setLocationData({
                        ...locationData,
                        formattedAddress: e.target.value,
                      })
                    }
                    rows="3"
                    className="w-full border rounded-xl p-3 mt-1"
                  />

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