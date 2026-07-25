import { FaClipboardList, FaCheckCircle, FaBuilding, FaHeadset } from "react-icons/fa";
import { motion } from "framer-motion";

const stats = [
  {
    icon: <FaClipboardList />,
    number: "25K+",
    title: "Complaints Submitted",
  },
  {
    icon: <FaCheckCircle />,
    number: "98%",
    title: "Resolution Rate",
  },
  {
    icon: <FaBuilding />,
    number: "150+",
    title: "Departments",
  },
  {
    icon: <FaHeadset />,
    number: "24×7",
    title: "Citizen Support",
  },
];

const Stats = () => {
  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl shadow-2xl text-white p-8 text-center"
            >

              <div className="text-5xl mb-4 flex justify-center">
                {item.icon}
              </div>

              <h2 className="text-4xl font-bold">
                {item.number}
              </h2>

              <p className="mt-3 text-lg">
                {item.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;