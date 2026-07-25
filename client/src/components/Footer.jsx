import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        <div>

          <h2 className="text-3xl font-bold">
            CivicSense AI
          </h2>

          <p className="mt-5 text-blue-100">
            AI Powered Smart Complaint Management System for citizens and government.
          </p>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <div className="space-y-3">

            <Link to="/">Home</Link><br />
            <Link to="/login">Login</Link><br />
            <Link to="/register">Register</Link>

          </div>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Departments
          </h3>

          <div className="space-y-3">

            <p>Road Department</p>
            <p>Electricity</p>
            <p>Water Supply</p>
            <p>Sanitation</p>

          </div>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-5 text-2xl">

            <FaFacebook />
            <FaInstagram />
            <FaLinkedin />
            <FaGithub />

          </div>

        </div>

      </div>

      <hr className="my-10 border-blue-700" />

      <p className="text-center text-blue-200">
        © 2026 CivicSense AI. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;