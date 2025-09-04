// src/components/HeroSection.jsx
import React, { useState, useEffect } from "react";

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full bg-black text-center">
      {/* Section 1 */}
      <section className="w-full h-screen flex items-center justify-center">
        <h1
          className={`text-5xl md:text-7xl font-bold transition-colors duration-500 ${
            scrolled ? "text-white" : "text-gray-400"
          }`}
        >
          9 years of <br /> transforming <br /> tech careers
        </h1>
      </section>

      {/* Section 2 */}
      <section className="w-full h-screen flex flex-col items-center justify-center text-white px-4">
        {/* Blue Icon */}
        <div className="bg-blue-600 p-4 rounded-2xl mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 14l9-5-9-5-9 5 9 5z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-10.922L12 14z"
            />
          </svg>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold">1.5 Lac+ learners</h2>
        <p className="text-gray-400 text-lg mt-4">
          cracked dream roles at top tech companies
        </p>
      </section>

      {/* Section 3 */}
      <section className="w-full h-screen flex flex-col items-center justify-center text-white px-4">
        {/* Green Icon */}
        <div className="bg-green-500 p-4 rounded-2xl mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 11c0-1.657 1.343-3 3-3h6v12H9a3 3 0 01-3-3V4h12"
            />
          </svg>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold">1,400 Alumni in MAANG</h2>
        <p className="text-gray-400 text-lg mt-4">
          &amp; more in 103/111 Unicorns
        </p>
      </section>

      {/* Section 4 */}
      <section className="w-full h-screen flex flex-col items-center justify-center text-white px-4">
        {/* Pink Icon */}
        <div className="bg-pink-500 p-4 rounded-2xl mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L15.09 8.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
          </svg>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold">1 Cr+ highest CTC</h2>
        <p className="text-gray-400 text-lg mt-4">
          after completing the course
        </p>
      </section>

      {/* Section 5 */}
      <section className="w-full h-screen flex flex-col items-center justify-center text-white px-4">
        {/* Blue Growth Icon */}
        <div className="bg-blue-600 p-4 rounded-2xl mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 17l6-6 4 4 6-6"
            />
          </svg>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold">128% average hike</h2>
        <p className="text-gray-400 text-lg mt-4">via our placement cell</p>

        <button className="mt-6 px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl shadow-lg hover:bg-orange-600 transition">
          Explore offerings
        </button>
      </section>
    </div>
  );
}