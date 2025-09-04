// import React from "react";

// const testimonials = [
//   {
//     name: "Twisam",
//     role: "Full Stack Developer",
//     img: "./public/human4.jpg", // replace with actual image
//     text: "From optometrist to IT pro, thanks to Coding Ninjas. Their lessons help me excel in projects. CN transformed my journey, giving me clarity and optimization skills!",
//     company: "Cogent e Private Ltd",
//   },
//   {
//     name: "Onkar Lapate",
//     role: "SDE - 1",
//     img: "./public/human5.webp", // replace with actual image
//     text: "Chose Coding Ninjas for structured, high-quality learning due to lack of support & structure. Top-notch mentors, quick TAs, and a supportive community. Best decision ever.",
//     company: "Coding Ninjas",
//   },
//   {
//     name: "Durgesh Chaubey",
//     role: "SDE - 1",
//     img: "./public/human3.jpg", // replace with actual image
//     text: "Coding Ninjas exceeded my college experience. After the course, I transitioned from a consultant to an SDE-1. Exceptional faculty, including alumni from top institutions like Stanford and IIT.",
//     company: "Coding Ninjas",
//   },
// ];

// const TestimonialSection = () => {
//   return (
//     <section className="bg-[#0f1117] text-white py-12 px-6 md:px-12">
//       <div className="max-w-7xl mx-auto">
//         {/* Category Tabs */}
//         <div className="flex flex-wrap justify-center gap-3 mb-10">
//           {["Non tech to tech", "Service to product", "Tier 2/3 colleges", "Job Bootcamp", "Upskilling Courses"].map((tab) => (
//             <button
//               key={tab}
//               className="px-4 py-2 rounded-full bg-[#1c1f26] text-sm font-medium hover:bg-[#f26a21] hover:text-white transition"
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* Testimonial Cards */}
//         <div className="grid gap-6 md:grid-cols-3">
//           {testimonials.map((t, idx) => (
//             <div
//               key={idx}
//               className="bg-[#1c1f26] rounded-2xl shadow-md p-6 flex flex-col items-center text-center"
//             >
//               <img
//                 src={t.img}
//                 alt={t.name}
//                 className="w-20 h-20 rounded-full border-2 border-[#f26a21] mb-4"
//               />
//               <h3 className="text-lg font-semibold">{t.name}</h3>
//               <p className="text-sm text-gray-400 mb-4">{t.role}</p>
//               <p className="text-sm text-gray-300 mb-6">{t.text}</p>
//               <div className="mt-auto flex justify-between items-center w-full text-sm text-gray-400">
//                 <span>Post</span>
//                 <span className="text-white">{t.company}</span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Button */}
//         <div className="flex justify-center mt-10">
//           <button className="px-6 py-3 bg-[#f26a21] text-white font-semibold rounded-md hover:bg-[#d85b1c] transition">
//             Explore offerings
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialSection;

import React from "react";
import { FaFacebook, FaGoogle, FaStar } from "react-icons/fa";
import { SiCodingninjas } from "react-icons/si";
import { GiLaurelCrown } from "react-icons/gi";

const testimonials = [
  {
    name: "Twisami",
    role: "Full Stack Developer",
    img: "./public/human4.jpg", // replace with actual image
    text: "From optometrist to IT pro, thanks to Coding Ninjas. Their lessons help me excel in projects. CN transformed my journey, giving me clarity and optimization skills!",
    company: "Cogent e Private Ltd",
  },
  {
    name: "Onkar Lapate",
    role: "SDE - 1",
    img: "./public/human5.webp", // replace with actual image
    text: "Chose Coding Ninjas for structured, high-quality learning due to lack of support & structure. Top-notch mentors, quick TAs, and a supportive community. Best decision ever.",
    company: "Coding Ninjas",
  },
  {
    name: "Durgesh Chaubey",
    role: "SDE - 1",
    img: "./public/human3.jpg", // replace with actual image
    text: "Coding Ninjas exceeded my college experience. After the course, I transitioned from a consultant to an SDE-1. Exceptional faculty, including alumni from top institutions like Stanford and IIT.",
    company: "Coding Ninjas",
  },
];

const ratings = [
  {
    icon: <FaFacebook className="text-blue-500 w-8 h-8" />,
    rating: "4.9",
    text: "700+ reviews",
  },
  {
    icon: <FaGoogle className="text-red-500 w-8 h-8" />,
    rating: "4.7",
    text: "2300+ reviews",
  },
  {
    icon: <SiCodingninjas className="text-orange-500 w-8 h-8" />,
    rating:"4.8",
    text: "Course rating",
  },
];

const TestimonialSection = () => {
  return (
    <section className="bg-[#0f1117] text-white py-12 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {["Non tech to tech", "Service to product", "Tier 2/3 colleges", "Job Bootcamp", "Upskilling Courses"].map((tab) => (
            <button
              key={tab}
              className="px-4 py-2 rounded-full bg-[#1c1f26] text-sm font-medium hover:bg-[#f26a21] hover:text-white transition"
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-6 md:grid-cols-3 mb-16">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#1c1f26] rounded-2xl shadow-md p-6 flex flex-col items-center text-center"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 rounded-full border-2 border-[#f26a21] mb-4"
              />
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{t.role}</p>
              <p className="text-sm text-gray-300 mb-6">{t.text}</p>
              <div className="mt-auto flex justify-between items-center w-full text-sm text-gray-400">
                <span>Post</span>
                <span className="text-white">{t.company}</span>
              </div>
            </div>
          ))}
        </div>

         {/* Explore Offerings Button */}
        <div className="flex justify-center mt-10">
          <button className="px-6 py-3 bg-[#f26a21] text-white font-semibold rounded-md hover:bg-[#d85b1c] transition">
            Explore offerings
          </button>
        </div>
        <br />
        <br />

        {/* Trusted By Learners Section */}
        <div className="relative bg-[#0f1117] text-center py-12 border-y border-gray-700 flex flex-col items-center">
          {/* Side Laurels */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 text-orange-500">
            <GiLaurelCrown className="w-16 h-16" />
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 text-orange-500">
            <GiLaurelCrown className="w-16 h-16" />
          </div>

          <h2 className="text-xl font-semibold mb-4">Trusted by learners</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            1,00,000+ Coding Ninjas alumni from 1,100+ companies & 4,400+ colleges working in top product companies
          </p>

          <div className="flex flex-wrap justify-center gap-12">
            {ratings.map((r, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {r.icon}
                <p className="flex items-center gap-1 text-lg font-semibold mt-2">
                  {r.rating} <FaStar className="text-yellow-400" />
                </p>
                <p className="text-gray-400 text-sm">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;