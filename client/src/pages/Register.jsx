// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { registerUser } from "../services/authService";
// import toast from "react-hot-toast";
// import {
//   FaUser,
//   FaEnvelope,
//   FaLock,
//   FaBuilding,
//   FaArrowLeft,
// } from "react-icons/fa";

// import registerImg from "../assets/register.png";

// function Register() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "citizen",
//     department: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     setLoading(true);

//     const res = await registerUser(formData);

//     toast.success(res.message);

//     setFormData({
//       name: "",
//       email: "",
//       password: "",
//       role: "citizen",
//       department: "",
//     });

//     navigate("/login");

//   } catch (err) {
//     toast.error(err.response?.data?.message || "Registration Failed");
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-6 py-6">

//       <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full">

//         {/* Left */}

//         <div className="hidden lg:flex flex-col justify-center items-center bg-blue-700 text-white p-10">

//           <img
//             src={registerImg}
//             alt="Register"
//             className="w-78 mb-6"
//           />

//           <h1 className="text-3xl font-bold text-center ">
//             CivicSense AI
//           </h1>

//           <p className="text-center mt-6 text-blue-100 leading-8">
//             AI Powered Smart Civic Complaint Management System
//             for Citizens, Officers and Government Authorities.
//           </p>

//         </div>

//         {/* Right */}

//         <div className="p-10 lg:p-10">

//           <Link
//             to="/"
//             className="inline-flex items-center gap-2 text-blue-700 mb-5"
//           >
//             <FaArrowLeft />
//             Back to Home
//           </Link>

//           <h2 className="text-4xl font-bold mb-8 text-gray-800">
//             Create Account
//           </h2>

//           <form onSubmit={handleSubmit} className="space-y-5">

//             <div className="flex items-center border rounded-xl px-4">

//               <FaUser className="text-gray-500" />

//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 placeholder="Full Name"
//                 className="w-full p-3 outline-none"
//                 onChange={handleChange}
//                 required
//               />

//             </div>

//             <div className="flex items-center border rounded-xl px-4">

//               <FaEnvelope className="text-gray-500" />

//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 placeholder="Email"
//                 className="w-full p-4 outline-none"
//                 onChange={handleChange}
//                 required
//               />

//             </div>

//             <div className="flex items-center border rounded-xl px-4">

//               <FaLock className="text-gray-500" />

//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 className="w-full p-4 outline-none"
//                 onChange={handleChange}
//                 required
//               />

//             </div>

//             <select
//               name="role"
//               className="w-full border rounded-xl p-4"
//               onChange={handleChange}
//               value={formData.role}
//             >
//               <option value="citizen">Citizen</option>
//               <option value="officer">Officer</option>
//               <option value="admin">Admin</option>
//             </select>

//             {formData.role === "officer" && (
//               <div className="flex items-center border rounded-xl px-4">

//                 <FaBuilding className="text-gray-500" />

//                 <select
//                   name="department"
//                   className="w-full p-4 outline-none"
//                   value={formData.department}
//                   onChange={handleChange}

//                 >
//                   <option value="">Select Department</option>
//                   <option>Road Department</option>
//                   <option>Water Supply</option>
//                   <option>Electricity</option>
//                   <option>Sanitation</option>
//                 </select>

//               </div>
//             )}

//             <button
//               className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold"
//             >
//               {loading ? "Creating Account..." : "Register"}
//             </button>

//           </form>

//           <p className="mt-8 text-center">

//             Already have an account?

//             <Link
//               to="/login"
//               className="text-blue-700 font-bold ml-2"
//             >
//               Login
//             </Link>

//           </p>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Register;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaBuilding,
  FaArrowLeft,
} from "react-icons/fa";

import { registerUser } from "../services/authService";
import registerImg from "../assets/register.png";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "citizen",
    department: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await registerUser(formData);

      toast.success(res.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "citizen",
        department: "",
      });

      navigate("/login");

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4 py-4">

      <div className="w-full max-w-5xl min-h-[540px] bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* LEFT PANEL */}

        <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 p-8 text-white">

          <img
            src={registerImg}
            alt="Register"
            className="w-72 h-72 object-contain"
          />

          <h1 className="text-3xl font-bold mt-2">
            CivicSense AI
          </h1>

          <p className="text-center text-blue-100 mt-5 leading-7 max-w-sm">
            Smart AI Powered Civic Complaint
            Management System for Citizens,
            Government Officers and Administrators.
          </p>

        </div>

        {/* RIGHT PANEL */}

        <div className="flex flex-col justify-center px-10 py-6">

          <Link
            to="/"
            className="flex items-center gap-2 text-blue-700 font-medium mb-4"
          >
            <FaArrowLeft />
            Back to Home
          </Link>

          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2 mb-5">
            Register to access CivicSense AI Portal
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-3"
          >
                        {/* Full Name */}

            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">

              <div className="bg-gray-100 px-4 py-4">
                <FaUser className="text-gray-500" />
              </div>

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="flex-1 px-4 py-4 outline-none"
                required
              />

            </div>

            {/* Email */}

            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">

              <div className="bg-gray-100 px-4 py-4">
                <FaEnvelope className="text-gray-500" />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="flex-1 px-4 py-4 outline-none"
                required
              />

            </div>

            {/* Password */}

            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">

              <div className="bg-gray-100 px-4 py-4">
                <FaLock className="text-gray-500" />
              </div>

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="flex-1 px-4 py-4 outline-none"
                required
              />

            </div>

            {/* Role */}

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none"
            >
              <option value="citizen">Citizen</option>
              <option value="officer">Officer</option>
              <option value="admin">Admin</option>
            </select>

            {/* Department */}

            {formData.role === "officer" && (

              <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">

                <div className="bg-gray-100 px-4 py-4">
                  <FaBuilding className="text-gray-500" />
                </div>

                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="flex-1 px-4 py-4 outline-none bg-white"
                >
                  <option value="">Select Department</option>
                  <option value="Road Department">Road Department</option>
                  <option value="Water Supply">Water Supply</option>
                  <option value="Electricity">Electricity</option>
                  <option value="Sanitation">Sanitation</option>
                </select>

              </div>

            )}

            {/* Register Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 transition duration-300 text-white py-4 rounded-xl text-lg font-semibold shadow-lg"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

          </form>

          <p className="text-center mt-5 text-gray-600">

            Already have an account?

            <Link
              to="/login"
              className="text-blue-700 font-semibold ml-2"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;