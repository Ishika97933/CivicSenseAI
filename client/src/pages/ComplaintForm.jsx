import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { createComplaint } from "../services/complaintService";

function ComplaintForm() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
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

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: files?.[0] || null,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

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

        setCoordinates({ latitude, longitude });

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`,
            {
              headers: { "Accept-Language": "en" },
            }
          );

          const result = await response.json();
          const address = result.address || {};

          setLocationData({
            country: address.country || "",
            state: address.state || "",
            district: address.state_district || address.district || "",
            city: address.city || address.town || address.village || "",
            ward: address.ward || "",
            pincode: address.postcode || "",
            locality: address.suburb || address.neighbourhood || "",
            street: address.road || "",
            formattedAddress: result.display_name || "",
          });

          setCivicContext({
            municipalCorporation:
              address.municipality || address.city_district || "",
          });

          toast.success("Location details fetched successfully");
        } catch (error) {
          console.error(error);
          toast.error("Unable to fetch address details");
        }

        setLocationLoading(false);
      },
      (error) => {
        console.error(error);
        toast.error(
          "Unable to get location. Please allow location permission."
        );
        setLocationLoading(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setAiResult(null);

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("location", formData.location);
      data.append("locationData", JSON.stringify(locationData));
      data.append("civicContext", JSON.stringify(civicContext));

      if (coordinates.latitude !== null && coordinates.longitude !== null) {
        data.append("latitude", String(coordinates.latitude));
        data.append("longitude", String(coordinates.longitude));
      }

      if (formData.image) {
        data.append("image", formData.image);
      }

      const res = await createComplaint(data);

      setAiResult({
        analysis: res.aiAnalysis,
        officer: res.assignedOfficer,
      });

      toast.success(res.message || "Complaint Submitted Successfully");

      setFormData({
        title: "",
        description: "",
        location: "",
        image: null,
      });

      setCoordinates({ latitude: null, longitude: null });

      setLocationData({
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

      setCivicContext({ municipalCorporation: "" });
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Complaint Submission Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30 pt-28 pb-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Complaint Details */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-5">
              Complaint Details
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Large pothole near main road"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the issue, its impact and surrounding details..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  required
                />
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3">
              <p className="text-sm text-blue-800">
                <span className="font-medium">Smart Classification:</span>{" "}
                Category, department and priority will be assigned automatically.
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-5">
              Location
            </h2>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Address / Landmark
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location or landmark"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                required
              />
            </div>

            <button
              type="button"
              onClick={getMyLocation}
              disabled={locationLoading}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-4 py-2.5 text-sm font-medium transition shadow-sm"
            >
              {locationLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent"></span>
                  Fetching...
                </>
              ) : (
                "Use My Location"
              )}
            </button>

            {/* Coordinates */}
            {coordinates.latitude !== null && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
                  <p className="text-xs text-slate-500">Latitude</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800">
                    {coordinates.latitude}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3">
                  <p className="text-xs text-slate-500">Longitude</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800">
                    {coordinates.longitude}
                  </p>
                </div>
              </div>
            )}

            {/* Detailed Address Fields */}
            {coordinates.latitude !== null && (
              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                <p className="text-sm font-medium text-blue-800 mb-3">
                  Location Details
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    ["country", "Country"],
                    ["state", "State"],
                    ["district", "District"],
                    ["city", "City"],
                    ["ward", "Ward"],
                    ["pincode", "Pincode"],
                    ["locality", "Locality"],
                    ["street", "Street / Road"],
                  ].map(([key, label]) => (
                    <input
                      key={key}
                      value={locationData[key]}
                      onChange={(e) =>
                        setLocationData({
                          ...locationData,
                          [key]: e.target.value,
                        })
                      }
                      placeholder={label}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  ))}

                  <input
                    value={civicContext.municipalCorporation}
                    onChange={(e) =>
                      setCivicContext({
                        ...civicContext,
                        municipalCorporation: e.target.value,
                      })
                    }
                    placeholder="Municipal Corporation"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:col-span-2"
                  />
                </div>

                <textarea
                  value={locationData.formattedAddress}
                  onChange={(e) =>
                    setLocationData({
                      ...locationData,
                      formattedAddress: e.target.value,
                    })
                  }
                  rows="2"
                  placeholder="Formatted Address"
                  className="w-full mt-3 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>
            )}
          </div>

          {/* Evidence */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-4">
              Supporting Evidence
            </h2>

            <label className="flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer transition py-8">
              <div className="text-center">
                <p className="text-sm font-medium text-slate-600">
                  Click to upload image
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  PNG, JPG up to 5MB
                </p>
              </div>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />
            </label>

            {formData.image && (
              <p className="mt-3 text-sm text-emerald-600 font-medium">
                ✓ {formData.image.name} selected
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-400 disabled:to-slate-400 text-white py-3.5 text-sm font-semibold shadow-md hover:shadow-lg transition-all"
          >
            {loading ? "Submitting Complaint..." : "Submit Complaint"}
          </button>
        </form>

        {/* AI Result */}
        {aiResult && (
          <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">
              <h2 className="text-base font-semibold">
                Complaint Submitted Successfully
              </h2>
              <p className="text-sm text-blue-100 mt-0.5">
                Your complaint has been classified and routed.
              </p>
            </div>

            <div className="p-5 space-y-4">
              {aiResult.analysis && (
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs text-slate-500">Category</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {aiResult.analysis.category}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs text-slate-500">Department</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {aiResult.analysis.department}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs text-slate-500">Priority</p>
                    <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                      {aiResult.analysis.priority}
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs text-slate-500">Confidence</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {(aiResult.analysis.confidence * 100).toFixed(0)}%
                    </p>
                    <div className="h-1.5 bg-slate-200 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, aiResult.analysis.confidence * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Assigned Officer</p>
                {aiResult.officer ? (
                  <div className="mt-1">
                    <p className="font-semibold text-slate-800">
                      {aiResult.officer.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {aiResult.officer.department}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1 text-sm text-amber-600 font-medium">
                    Officer assignment is pending
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate("/my-complaints")}
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-sm font-medium transition"
              >
                View My Complaints
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ComplaintForm;