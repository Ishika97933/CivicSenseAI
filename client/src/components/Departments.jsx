import {
  FaRoad,
  FaTint,
  FaLightbulb,
  FaTrash,
  FaTree,
  FaShieldAlt,
} from "react-icons/fa";

const departments = [
  {
    icon: <FaRoad />,
    title: "Road Department",
    desc: "Road damage, potholes and street maintenance.",
  },
  {
    icon: <FaTint />,
    title: "Water Supply",
    desc: "Water leakage and supply related complaints.",
  },
  {
    icon: <FaLightbulb />,
    title: "Electricity",
    desc: "Street light and electricity issues.",
  },
  {
    icon: <FaTrash />,
    title: "Sanitation",
    desc: "Garbage collection and cleanliness.",
  },
  {
    icon: <FaTree />,
    title: "Parks & Gardens",
    desc: "Public parks and greenery maintenance.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Public Safety",
    desc: "Safety and emergency civic issues.",
  },
];

const Departments = () => {
  return (
    <section
      id="departments"
      className="py-24 bg-gradient-to-b from-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Government <span className="text-blue-700">Departments</span>
          </h2>

          <p className="text-gray-600 mt-4">
            Complaints are automatically forwarded to the concerned department.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {departments.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl transition p-8 border-t-4 border-blue-700"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-3xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Departments;