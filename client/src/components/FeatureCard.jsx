import React from "react";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-6 w-full max-w-[320px] mx-auto">
      
      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl mb-5">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-gray-800 mb-3">
        {title}
      </h3>

      <p className="text-gray-600 text-[15px] leading-7">
        {description}
      </p>

    </div>
  );
};

export default FeatureCard;