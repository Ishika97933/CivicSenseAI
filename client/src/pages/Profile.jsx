import { useEffect, useState } from "react";
import { FaUserCircle, FaEnvelope, FaUserShield, FaBuilding } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  getMyProfile,
  uploadProfileImage,
} from "../services/authService";
import { useAuth } from "../context/AuthContext";

import toast from "react-hot-toast";

function Profile() {

  const [user, setUser] = useState(null);
  const [image, setImage] = useState(null);
  const { updateUser } = useAuth();

useEffect(() => {

  loadProfile();

}, []);

const loadProfile = async () => {

  try {

    const res = await getMyProfile();

    setUser(res.user);

  } catch (error) {

    console.log(error);

  }

};

const handleImageUpload = async () => {

  if (!image) {

    return toast.error("Please Select Image");

  }

  try {

    const formData = new FormData();

    formData.append("image", image);

    const res = await uploadProfileImage(formData);

updateUser(res.user);

setUser(res.user);

toast.success(res.message);

  } catch (error) {

    toast.error("Image Upload Failed");

  }

};

  if (!user) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <h1 className="text-3xl font-bold">

          Loading Profile...

        </h1>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 pt-32 pb-10 px-5">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        <div className="bg-blue-700 h-36 flex items-center justify-center">

          <div className="flex flex-col items-center">

  {user.profileImage ? (

    <img
      src={`http://localhost:5000${user.profileImage}`}
      alt="Profile"
      className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg"
    />

  ) : (

    <FaUserCircle className="text-white text-8xl" />

  )}

</div>

        </div>
        <div className="flex flex-col items-center mt-6 gap-3">

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setImage(e.target.files[0])}
    className="border rounded-lg p-2"
  />

  <button
    onClick={handleImageUpload}
    className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-xl font-semibold"
  >
    Upload Photo
  </button>

</div>

        <div className="text-center mt-6">

          <h1 className="text-4xl font-bold text-gray-800">

            {user.name}

          </h1>

          <p className="mt-2 text-lg text-blue-700 font-semibold uppercase">

            {user.role}

          </p>

        </div>

        <div className="p-10">
                    <div className="grid md:grid-cols-2 gap-8 mt-10">

            {/* Full Name */}

            <div className="bg-gray-50 rounded-2xl p-6 shadow">

              <div className="flex items-center gap-3 mb-3">

                <FaUserCircle className="text-blue-700 text-2xl" />

                <h2 className="text-lg font-semibold">
                  Full Name
                </h2>

              </div>

              <p className="text-gray-700 text-lg">
                {user.name}
              </p>

            </div>

            {/* Email */}

            <div className="bg-gray-50 rounded-2xl p-6 shadow">

              <div className="flex items-center gap-3 mb-3">

                <FaEnvelope className="text-blue-700 text-2xl" />

                <h2 className="text-lg font-semibold">
                  Email
                </h2>

              </div>

              <p className="text-gray-700 text-lg">
                {user.email}
              </p>

            </div>

            {/* Role */}

            <div className="bg-gray-50 rounded-2xl p-6 shadow">

              <div className="flex items-center gap-3 mb-3">

                <FaUserShield className="text-blue-700 text-2xl" />

                <h2 className="text-lg font-semibold">
                  Role
                </h2>

              </div>

              <p className="text-gray-700 text-lg capitalize">
                {user.role}
              </p>

            </div>

            {/* Department */}

            {user.role === "officer" && (

  <div className="bg-gray-50 rounded-2xl p-6 shadow">

    <div className="flex items-center gap-3 mb-3">

      <FaBuilding className="text-blue-700 text-2xl" />

      <h2 className="text-lg font-semibold">
        Department
      </h2>

    </div>

    <p className="text-gray-700 text-lg">

      {user.department}

    </p>

  </div>

)}

          </div>

          <div className="mt-10 text-center">
                        <Link
              to="/forgot-password"
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Change Password
            </Link>

            <Link
              to="/"
              className="ml-4 inline-block border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;