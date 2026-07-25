import { FaUserPlus, FaClipboardList, FaRobot, FaBuilding, FaSearchLocation, FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const steps = [
  {
    icon: <FaUserPlus />,
    title: "Register",
    desc: "Create your account securely.",
  },
  {
    icon: <FaClipboardList />,
    title: "Submit Complaint",
    desc: "Upload complaint with image & location.",
  },
  {
    icon: <FaRobot />,
    title: "AI Analysis",
    desc: "AI categorizes your complaint automatically.",
  },
  {
    icon: <FaBuilding />,
    title: "Department Assigned",
    desc: "Correct department gets notified instantly.",
  },
  {
    icon: <FaSearchLocation />,
    title: "Track Status",
    desc: "Monitor every update in real time.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Issue Resolved",
    desc: "Complaint closed after verification.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            How It <span className="text-blue-700">Works</span>
          </h2>

          <p className="text-gray-600 mt-5">
            Report a complaint in just a few simple steps.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {steps.map((step, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-blue-50 rounded-3xl p-8 shadow-md hover:shadow-xl transition"
            >

              <div className="w-16 h-16 rounded-full bg-blue-700 text-white flex items-center justify-center text-2xl mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {index + 1}. {step.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {step.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;