import FeatureCard from "./FeatureCard";

import {
  FaRobot,
  FaMapMarkedAlt,
  FaCamera,
  FaBuilding,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

const featureData = [
  {
    icon: <FaRobot />,
    title: "AI Complaint Analysis",
    desc: "Automatically categorizes complaints using AI.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Live Tracking",
    desc: "Track complaint progress in real time.",
  },
  {
    icon: <FaCamera />,
    title: "Image Upload",
    desc: "Upload images of civic issues easily.",
  },
  {
    icon: <FaBuilding />,
    title: "Department Assignment",
    desc: "Automatically assigns the right department.",
  },
  {
    icon: <FaChartLine />,
    title: "Analytics Dashboard",
    desc: "Real-time reports and complaint analytics.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Platform",
    desc: "Role-based secure authentication system.",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Why Choose
            <span className="text-blue-700"> CivicSense AI</span>
          </h2>

          <p className="text-gray-600 mt-5">
            Smart AI-powered complaint management platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">

          {featureData.map((item, index) => (
            <FeatureCard
              key={index}
              icon={item.icon}
              title={item.title}
              desc={item.desc}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;