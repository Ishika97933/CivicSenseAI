import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "How can I submit a complaint?",
    answer:
      "Create an account, login, and fill out the complaint form with details and images.",
  },
  {
    question: "Can I track my complaint?",
    answer:
      "Yes, every complaint has a live status that can be tracked from your dashboard.",
  },
  {
    question: "How are complaints assigned?",
    answer:
      "Our AI analyzes the complaint and automatically assigns it to the appropriate department.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Yes, CivicSense AI uses secure authentication and role-based access control.",
  },
  {
    question: "Can I upload images with my complaint?",
    answer:
      "Yes, image upload is supported for faster verification and resolution.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">

      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Frequently Asked
            <span className="text-blue-700"> Questions</span>
          </h2>

          <p className="text-gray-600 mt-4">
            Find answers to common questions about CivicSense AI.
          </p>

        </div>

        <div className="space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="border rounded-2xl shadow-sm overflow-hidden"
            >

              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-lg hover:bg-blue-50"
              >
                {faq.question}

                {active === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </button>

              {active === index && (
                <div className="px-6 pb-6 text-gray-600 leading-7">
                  {faq.answer}
                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default FAQ;