import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is the Full Stack Web Development Job Bootcamp program?",
      answer:
        "It is an intensive program designed to make you job-ready with hands-on full stack web development projects, mentorship, and placement support.",
    },
    {
      question: "What is the refund policy for the Full Stack Developer Bootcamp?",
      answer:
        "You will be eligible for a refund if you do not secure a job within the placement guarantee period, subject to terms and conditions.",
    },
    {
      question: "Who is eligible to enroll in the Full Stack Web Developer Bootcamp?",
      answer:
        "Any graduate or final-year student with basic programming knowledge and interest in web development is eligible.",
    },
    {
      question: "What is the duration of the Full Stack Web Development course?",
      answer:
        "The course typically lasts for 6 to 8 months with live classes and projects.",
    },
    {
      question:
        "I have been working at a service-based MNC for 2 years with a 4 LPA CTC. Will I be able to get a job at a product-based company with a better package with the help of this program?",
      answer:
        "Yes, many learners from similar backgrounds have transitioned to product-based companies with higher packages after completing the program.",
    },
    {
      question:
        "How good is the placement record for this Full Stack Web Developer Bootcamp?",
      answer:
        "The placement record is strong, with top recruiters hiring from the program regularly.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white" id="faqs">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Frequently Asked Questions
        </h2>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl shadow-sm p-5 cursor-pointer bg-gray-50 hover:shadow-md transition"
              onClick={() => toggleFaq(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-800">
                  {faq.question}
                </h3>
                <FaChevronDown
                  className={`text-gray-600 transform transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && (
                <p className="mt-3 text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;