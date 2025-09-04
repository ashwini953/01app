// src/components/IITCertifications.jsx
import React from "react";
import { FaPython, FaNodeJs } from "react-icons/fa";
import { SiOpencv, SiTensorflow, SiOpenai, SiMysql, SiJavascript, SiReact, SiCplusplus, SiC } from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";
import { GrGraphQl } from "react-icons/gr";

export default function IITCertifications() {
  const certifications = [
    // --- Your 3 cards (previous) ---
    {
      title: "PG Certification in Data Analytics with GenAI",
      institute: "E&ICT Academy, IIT Guwahati",
      duration: "6 months",
      img: "/public/iitguhati.jpg",
      icons: [
        <SiOpenai key="ai" className="text-black" />,
        <SiTensorflow key="tf" className="text-blue-900" />,
        <SiMysql key="sql" className="text-orange-500 text-2xl" />,
      ],
    },
    {
      title: "PG Certification in Data Science with GenAI",
      institute: "E&ICT Academy, IIT Guwahati",
      duration: "9 months",
      img: "/public/iitguhati1.jpg",
      icons: [
        <FaPython key="py" />,
        <SiOpencv key="cv" className="text-blue-400" />,
        <SiTensorflow key="tf" className="text-blue-900" />,
      ],
    },
    {
      title: "Advanced Certification in GenAI for Non-Tech Professionals",
      institute: "IITM Pravartak, TIH IIT Madras",
      duration: "6 months",
      img: "/public/iitmadras.png",
      icons: [
        <SiOpenai key="ai" className="text-black" />,
        <SiTensorflow key="tf" className="text-blue-900" />,
      ],
    },

    // --- New 3 cards (from your screenshot) ---
    {
      title: "Training and Internship Certification in Advanced DSA",
      institute: "IITM Pravartak, TIH IIT Madras",
      duration: "4 months",
      img: "/public/iitmadras3.jpg",
      icons: [
        <SiC key="c" className="text-blue-500" />,
        <TbBrandCpp key="cpp" className="text-blue-700" />,
        <SiOpencv key="cv" className="text-blue-400" />,
      ],
    },
    {
      title: "Training and Internship Certification in Data Analytics",
      institute: "E&ICT Academy, IIT Guwahati",
      duration: "6 months",
      img: "/public/iitguhati2.webp",
      icons: [
        <SiMysql key="sql" className="text-orange-500 text-2xl" />,
        <FaPython key="py" className="text-blue-700" />,
        <GrGraphQl key="graphql" className="text-pink-500" />,
      ],
    },
    {
      title: "Training and Internship Certification in Full Stack Web Development",
      institute: "IITM Pravartak, TIH IIT Madras",
      duration: "9 months",
      img: "/public/iitguhati1.jpg",
      icons: [
        <SiReact key="react" className="text-blue-500" />,
        <FaNodeJs key="node" className="text-green-600" />,
        <SiJavascript key="js" className="text-yellow-500" />,
      ],
    },
  ];

  return (
    <section className="w-full py-20 bg-gray-50 font-[Poppins]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Left Sidebar */}
          <div className="relative md:col-span-1 flex flex-col items-start">
            <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-300"></div>
            <div className="pl-8">
              <h3 className="text-xl font-bold text-[#2C333F] flex items-center gap-2">
                🎓 IIT Certifications
              </h3>
              <span className="mt-3 inline-block text-sm text-white font-semibold bg-black px-4 py-1 rounded-full">
                For graduates
              </span>
            </div>
          </div>

          {/* Right side - Certification Cards */}
          <div className="md:col-span-3 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100 overflow-hidden flex flex-col"
              >
                {/* Course Image */}
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-40 object-cover"
                />

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-md font-bold text-[#2C333F] mb-2 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {course.institute}
                  </p>

                  {/* Bottom row */}
                  <div className="mt-auto flex items-center justify-between text-gray-600 text-sm">
                    <div className="flex gap-2 text-xl text-[#F36D35]">
                      {course.icons.map((icon, i) => (
                        <span key={i}>{icon}</span>
                      ))}
                    </div>
                    <span>{course.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}