import React from "react";

export default function ComparisonSection() {
  return (
    <section className="bg-[#0b0d17] text-white py-16 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-center text-2xl md:text-xl font-bold text-sky-400 mb-10">
          The Coding Ninjas advantage
        </h2>

        {/* Header Row */}
        <div className="grid grid-cols-3 gap-4 items-center border-b border-gray-700 pb-4">
          {/* Empty left side */}
          <div></div>

          {/* Coding Ninjas column */}
          <div className="flex flex-col items-center">
            {/* Replace this div with actual CN logo */}
            <div className=" flex items-center justify-center rounded-full text-white ">
                {/* font-bold text-lg */}
              
            </div>
            <p className="mt-2 text-gray-300 text-sm">
              <img src="/public/logo.png" alt="" height={200} width={220}/> 
            </p>
          </div>

          {/* Free resources column */}
          <div className="text-center">
            <p className="text-gray-300 text-sm">Free resources</p>
          </div>
        </div>

        {/* Features Rows */}
        <div className="space-y-6 mt-6">
          {[
            "Structured + problem solving based",
            "Fastest 1:1 doubt support",
            "Integrated prep platform",
            "Profiles highlighted on Naukri",
          ].map((feature, index) => (
            <div
              key={index}
              className="grid grid-cols-3 gap-4 items-center border-b border-gray-800 pb-4"
            >
              {/* Feature name */}
              <p className="text-gray-200">{feature}</p>

              {/* Coding Ninjas ✅ */}
              <div className="flex justify-center">
                <div className="h-7 w-7 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
              </div>

              {/* Free resources ❌ */}
              <div className="flex justify-center">
                <div className="h-7 w-7 rounded-full bg-red-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">✕</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}