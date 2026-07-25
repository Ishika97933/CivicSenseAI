import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Contact <span className="text-blue-700">Us</span>
          </h2>

          <p className="text-gray-600 mt-4">
            We're here to help you with your civic concerns.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <div className="space-y-8">

            <div className="flex gap-5 items-start bg-white p-6 rounded-2xl shadow">

              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3 className="font-bold text-xl">
                  Office Address
                </h3>

                <p className="text-gray-600 mt-2">
                  Smart City Office,
                  Patna, Bihar, India
                </p>
              </div>

            </div>

            <div className="flex gap-5 items-start bg-white p-6 rounded-2xl shadow">

              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl">
                <FaPhoneAlt />
              </div>

              <div>
                <h3 className="font-bold text-xl">
                  Phone
                </h3>

                <p className="text-gray-600 mt-2">
                  +91 9876543210
                </p>
              </div>

            </div>

            <div className="flex gap-5 items-start bg-white p-6 rounded-2xl shadow">

              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl">
                <FaEnvelope />
              </div>

              <div>
                <h3 className="font-bold text-xl">
                  Email
                </h3>

                <p className="text-gray-600 mt-2">
                  support@civicsenseai.com
                </p>
              </div>

            </div>

          </div>

          {/* Right */}

          <form className="bg-white shadow-xl rounded-3xl p-8">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-xl p-4 mb-5 outline-none focus:border-blue-600"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-xl p-4 mb-5 outline-none focus:border-blue-600"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border rounded-xl p-4 mb-5 outline-none focus:border-blue-600"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border rounded-xl p-4 mb-6 outline-none focus:border-blue-600"
            ></textarea>

            <button
              className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;