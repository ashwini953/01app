// src/components/Offerings.jsx
import React from "react";
import { FaGlobe, FaChartBar, FaClock, FaCode, FaUsers } from "react-icons/fa";

export default function Offerings() {
  const offerings = [
    {
      title: "Full Stack Web Development with GenAI",
      hrs: "140+ Hrs of content",
      problems: "600+ Problems",
      learners: "10k+ Learners",
      icon: <FaGlobe className="text-blue-600 text-5xl" />,
    },
    {
      title: "Data Analytics with GenAI",
      hrs: "100+ Hrs of content",
      problems: "300+ Problems",
      learners: "2000+ Learners",
      icon: <FaChartBar className="text-green-600 text-5xl" />,
    },
  ];

  return (
    <section className="w-full py-20 bg-white font-[Poppins] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Background Heading */}
        <h2 className="text-[90px] font-extrabold text-gray-200 text-center uppercase absolute inset-x-0 top-10 tracking-widest pointer-events-none select-none">
          Our Offerings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10 mt-20">
          {/* Left side - Job Bootcamp */}
          <div className="relative md:col-span-1 flex flex-col items-start">
            {/* Vertical Line */}
            <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-300"></div>

            <div className="pl-8">
              <h3 className="text-xl font-bold text-[#2C333F] flex items-center gap-2">
                🏕 Job Bootcamp
              </h3>
              <span className="mt-3 inline-block text-sm text-[#F36D35] font-semibold bg-orange-100 px-4 py-1 rounded-full">
                For graduates
              </span>
            </div>
          </div>

          {/* Right side - Offerings cards */}
          <div className="md:col-span-3 grid gap-8 md:grid-cols-2">
            {offerings.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-8 border border-gray-100"
              >
                {/* Icon */}
                <div className="mb-4">{item.icon}</div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#2C333F] mb-4 leading-snug">
                  {item.title}
                </h3>

                {/* Details with icons */}
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <FaClock className="text-gray-500" /> {item.hrs}
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCode className="text-gray-500" /> {item.problems}
                  </li>
                  <li className="flex items-center gap-2">
                    <FaUsers className="text-gray-500" /> {item.learners}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}