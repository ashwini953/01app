// src/components/NewLaunches.jsx
import React from "react";
import { FaRobot, FaMagic, FaDatabase } from "react-icons/fa";

export default function NewLaunches() {
  const launches = [
    {
      title: "Advanced Certification in GenAI & Multi Agent Systems",
      hrs: "100+ Hrs of content",
      problems: "300+ Problems",
      learners: "576+ Learners",
      icon: <FaRobot className="text-blue-500 text-4xl" />,
    },
    {
      title: "Advanced Certification in GenAI for Non-tech Professionals",
      hrs: "100+ Hrs of content",
      problems: "300+ Problems",
      learners: "523+ Learners",
      icon: <FaMagic className="text-pink-500 text-4xl" />,
    },
    {
      title: "Advanced Certification in Data Science with GenAI",
      hrs: "140+ Hrs of content",
      problems: "600+ Problems",
      learners: "780+ Learners",
      icon: <FaDatabase className="text-orange-500 text-4xl" />,
    },
  ];

  return (
    <section className="w-full py-20 bg-white font-[Poppins]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Left Sidebar */}
          <div className="relative md:col-span-1 flex flex-col items-start">
            {/* vertical line */}
            <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-300"></div>

            {/* title */}
            <div className="pl-8">
              <h3 className="text-xl font-bold text-[#2C333F] flex items-center gap-2">
                <span className="text-red-500">✦</span> New Launches
              </h3>
              <span className="mt-3 inline-block text-sm text-blue-600 font-semibold bg-blue-100 px-4 py-1 rounded-full">
                For graduates
              </span>
            </div>
          </div>

          {/* Right side - New Launches cards */}
          <div className="md:col-span-3 grid gap-6 md:grid-cols-3">
            {launches.map((course, index) => (
              <div
                key={index}
                className="bg-blue-50 rounded-xl border border-gray-200 hover:shadow-md transition p-6 text-center"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">{course.icon}</div>

                {/* Title */}
                <h3 className="text-md font-bold text-[#2C333F] mb-4 leading-snug">
                  {course.title}
                </h3>

                {/* Stats */}
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>{course.hrs}</li>
                  <li>{course.problems}</li>
                  <li>{course.learners}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}