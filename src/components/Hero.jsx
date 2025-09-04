export default function Hero() {
  return (
    <section className="bg-black font-sans h-180">
        {/* bg-[#fefcfb] */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left content */}
        <div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Unlock Your <span className="text-orange-600">Coding Potential</span>
          </h1>
          <p className="mt-6 text-lg text-white">
            Join millions of learners on Coding Ninjas and build skills that will shape your future. 
            Learn from industry experts, master problem solving, and prepare for your dream career.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition">
              Explore Courses
            </button>
            <button className="border border-gray-300 hover:border-orange-600 text-white hover:text-orange-600 font-semibold px-6 py-3 rounded-lg transition">
              Free Trial
            </button>
          </div>
        </div>

        {/* Right image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/hero1.webp"   // 👉 replace with your own image in /public folder
            alt="Coding illustration"
            className="w-full max-w-md lg:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}