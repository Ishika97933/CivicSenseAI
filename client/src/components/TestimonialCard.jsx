import { FaStar } from "react-icons/fa";

const TestimonialCard = ({ image, name, role, review }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 p-8">

      <div className="flex items-center gap-4 mb-5">

        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-4 border-blue-100"
        />

        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>

      </div>

      <div className="flex text-yellow-400 mb-4">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>

      <p className="text-gray-600 leading-7">
        "{review}"
      </p>

    </div>
  );
};

export default TestimonialCard;