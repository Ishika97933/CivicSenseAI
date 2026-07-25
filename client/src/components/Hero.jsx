import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen flex items-center pt-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            🇮🇳 AI Powered Smart Governance
          </span>

          <h1 className="text-5xl font-bold mt-6 leading-tight text-gray-900">

            Smart Civic
            <br />

            Complaint
            <span className="text-blue-700"> Management</span>

          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9 max-w-xl">

            Empowering citizens to report civic issues,
            monitor complaint status, and improve city
            services using Artificial Intelligence.

          </p>

          <div className="mt-10 flex gap-5">

            <Link
              to="/register"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl transition"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-4 rounded-xl transition"
            >
              Login
            </Link>

          </div>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
    src="/hero.jfif"
    alt="Hero"
    className="w-full max-w-2xl object-contain drop-shadow-2xl hover:scale-105 transition duration-500"
/>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;