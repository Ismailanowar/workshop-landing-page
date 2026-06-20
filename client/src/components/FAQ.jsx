import { useState } from "react";

const faqs = [
  {
    question: "Do I need prior experience in AI or Robotics?",
    answer:
      "No, this workshop is beginner-friendly and designed for children aged 8–14. We start with simple concepts and gradually move to hands-on activities.",
  },
  {
    question: "Will the workshop sessions be recorded?",
    answer:
      "Yes, all live sessions will be recorded so students can revisit lessons anytime during the workshop period.",
  },
  {
    question: "What do students need to join the workshop?",
    answer:
      "Students will need a computer or laptop, a stable internet connection, and enthusiasm to learn and explore AI & Robotics.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 mt-3">
            Have questions? Here are some quick answers about the workshop.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left px-6 py-5 bg-gray-50 hover:bg-gray-100 transition"
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>

                <span className="text-2xl font-bold text-blue-600">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 pt-1 bg-white">
                  <p className="text-gray-700 leading-7">{faq.answer}</p>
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