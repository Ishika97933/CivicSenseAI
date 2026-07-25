import TestimonialCard from "./TestimonialCard";

const reviews = [
  {
    image: "https://i.pravatar.cc/150?img=12",
    name: "Rahul Kumar",
    role: "Citizen",
    review:
      "The complaint tracking system is very easy to use. My road repair issue was resolved within a few days.",
  },
  {
    image: "https://i.pravatar.cc/150?img=32",
    name: "Priya Sharma",
    role: "Citizen",
    review:
      "Uploading complaint images and getting real-time updates made the whole process transparent.",
  },
  {
    image: "https://i.pravatar.cc/150?img=45",
    name: "Amit Singh",
    role: "Citizen",
    review:
      "A modern platform that connects citizens with government departments efficiently.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            What Citizens
            <span className="text-blue-700"> Say</span>
          </h2>

          <p className="text-gray-600 mt-4">
            Trusted by thousands of citizens across the city.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {reviews.map((item, index) => (
            <TestimonialCard
              key={index}
              {...item}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;