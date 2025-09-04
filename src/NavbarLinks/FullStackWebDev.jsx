import React, { useState } from "react";
import { FaUsers, FaChalkboardTeacher, FaLightbulb, FaBolt, FaVideo } from "react-icons/fa";
import { FaGithub, FaLinkedin, FaFileAlt, FaComments, FaUserFriends } from "react-icons/fa";
import Footer from "../components/Footer";
import FaqSection from "./FaqSection";



const FullStackWebDev = () => {
    const [showPopup, setShowPopup] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault(); //prevent page reload
        setShowPopup(true); //show popup
    };

  return (
    <>
      {/* Existing Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white min-h-screen px-6 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-sm font-medium bg-orange-500 px-3 py-1 rounded-full">
              For professionals
            </span>

            <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">
              Full Stack Web Development <br /> Job Bootcamp with GenAI
            </h1>

            <p className="mt-6 text-lg text-gray-300">
              Choose <span className="font-semibold">MERN stack</span> or{" "}
              <span className="font-semibold">Spring Boot</span> and acquire
              expertise through practical application and real-world projects.
            </p>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-gray-800 rounded-full text-sm">
                Placement assistance
              </span>
              <span className="px-4 py-2 bg-gray-800 rounded-full text-sm">
                AI-infused curriculum
              </span>
              <span className="px-4 py-2 bg-gray-800 rounded-full text-sm">
                1:1 mentorship
              </span>
              <span className="px-4 py-2 bg-gray-800 rounded-full text-sm">
                Faculty from MAANG
              </span>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <h3 className="text-2xl font-bold">95%</h3>
                <p className="text-gray-400 text-sm">Placement rate</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">1200+</h3>
                <p className="text-gray-400 text-sm">Companies Hiring</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">128%</h3>
                <p className="text-gray-400 text-sm">Average hike</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">1.5L+</h3>
                <p className="text-gray-400 text-sm">Learners</p>
              </div>
            </div>

            <p className="mt-6 text-gray-300">
              Know in-depth details in our free webinar 
            </p>
          </div>

          {/* Right Form */}
          <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 w-120">
            <h2 className="text-2xl font-bold mb-4">
              Book a <span className="text-red-500">Free 15 min Webinar</span> to
              know more
            </h2>

            <form  onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Name *</label>
                <input
                  type="text"
                  placeholder="Enter name"
                  className="w-full mt-1 p-3 border rounded-lg focus:ring focus:ring-orange-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Email *</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full mt-1 p-3 border rounded-lg focus:ring focus:ring-orange-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full mt-1 p-3 border rounded-lg focus:ring focus:ring-orange-400"
                  required
                />
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Experience:
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="experience" />
                    Working professional - Technical roles
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="experience" />
                    Working professional - Non technical
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="experience" />
                    College student - Final year
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="experience" />
                    College student - 1st to pre-final year
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="experience" />
                    Others
                  </label>
                </div>
              </div>

              <button className="w-full bg-orange-600 hover:bg-orange-500 text-white py-3 rounded-lg font-semibold">
                Continue booking webinar →
              </button>
            </form>
          </div>
        </div>
    </section>
        {/*Popup Confirmation*/}
        {
            showPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50 transition duration-300">
                    <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-xl w-96 text-center transform transition-all scale-95 animate-fadeIn">
                        <h2 className="text-2xl font-bold text-orange-600">
                            Booking is confirmed!
                        </h2>
                        <p className="mt-4">
                            your booking for the webinar is confirmed. <br /> Thank you!
                        </p>
                        <button onClick={() => setShowPopup(false)}
                            className="mt-6 bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold">
                                close
                            
                        </button>
                    </div>
                </div>
            )
        }
      
{/* end */}
      {/* New Section: Bootcamp Brochure + Hired Companies */}
      <section className="bg-white text-gray-800 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Brochure Buttons */}
          <h2 className="text-2xl font-bold mb-6">Job Bootcamp brochure</h2>
          <div className="flex justify-center gap-6 mb-12">
            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800">
              Download MERN brochure
            </button>
            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800">
              Download Springboot brochure
            </button>
          </div>

          {/* Companies */}
          <h3 className="text-xl font-semibold mb-8">
            Ninjas who took this bootcamp got hired at
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <img src="./public/Bp-Logo.png" alt="bp" className="h-12 mx-auto" />
            <img src="./public/paypal.webp"  alt="paypal" className="h-24 w-24 mx-auto" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="mastercard" className="h-12 mx-auto" />
            <img src="./public/OIP.jpg" alt="converj" className="h-12 mx-auto" />
          </div>
        </div>
      </section>
      {/* end */}


    {/* Bootcamp Journey Section */}
<section className="bg-white py-16">
  <div className="max-w-6xl mx-auto px-6">
    {/* Left Heading */}
    <div className="mb-12">
      <h2 className="text-indigo-600 font-semibold uppercase">Bootcamp Journey</h2>
      <h3 className="text-4xl font-bold text-gray-900 leading-snug">
        Future-proof your career <br />
        with <span className="text-blue-600">GenAI skills</span>
      </h3>
    </div>

    {/* Roadmap Container */}
    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12">
      
      {/* Left Bubble Section */}
      <div className="flex flex-col gap-20 relative">
        {/* Line */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-300 hidden lg:block"></div>

        {/* Step 1 */}
        <div className="flex items-center gap-4 relative">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-2xl">
            🚀
          </div>
          <span className="font-semibold text-orange-600">Excited!</span>
        </div>

        {/* Step 2 */}
        <div className="flex items-center gap-4 relative">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-2xl">
            😎
          </div>
          <span className="font-semibold text-purple-600">Confident</span>
        </div>

        {/* Step 3 */}
        <div className="flex items-center gap-4 relative">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-2xl">
            😇
          </div>
          <span className="font-semibold text-blue-600">Supported</span>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 space-y-12">
        {/* Step 1 Content */}
        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-2">Kickstart your journey</h4>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Orientation by Ankush Singla</li>
            <li>Meet your program instructors</li>
            <li>Meet your peers</li>
          </ul>
        </div>

        {/* Step 2 Content */}
        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-2">Master full stack by solving real problems</h4>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Build real-world projects</li>
            <li>Get doubts resolved via 1:1 sessions</li>
            <li>Meet industry experts</li>
          </ul>
        </div>

        {/* Step 3 Content */}
        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-2">Experts to help you prepare for interviews</h4>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Resume and profile creation</li>
            <li>Mock interviews</li>
            <li>Soft-skill training</li>
          </ul>
        </div>
      </div>
    </div>

    {/* Button */}
    <div className="mt-12">
      <button
        onClick={() => alert("Your booking for webinar is confirmed. Thank you!")}
        className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-lg"
      >
        Book a free webinar
      </button>
    </div>
  </div>
</section>
{/* end */}

    {/* Placement Benefits Section */}
<section className="bg-gray-50 py-16">
  <div className="max-w-6xl mx-auto px-6 text-center">
    {/* Heading */}
    <h2 className="text-3xl font-bold text-gray-900 mb-12">Placement benefits</h2>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      
      {/* Benefit 1 */}
      <div className="flex flex-col items-center text-center">
        <div className="text-4xl mb-4">🏃‍♂️</div>
        <h3 className="font-semibold text-lg">Profiles highlighted on hirist.com</h3>
        <p className="text-gray-600 mt-2">Get access to an abundance of job openings</p>
      </div>

      {/* Benefit 2 */}
      <div className="flex flex-col items-center text-center">
        <div className="text-4xl mb-4">🏢</div>
        <h3 className="font-semibold text-lg">1200+ Companies Hiring</h3>
        <p className="text-gray-600 mt-2">
          Expanded job search with a vast network of companies hiring.
        </p>
      </div>

      {/* Benefit 3 */}
      <div className="flex flex-col items-center text-center">
        <div className="text-4xl mb-4">📌</div>
        <h3 className="font-semibold text-lg">Profiles highlighted on naukri.com</h3>
        <p className="text-gray-600 mt-2">
          Make a distinct mark for yourself on India’s leading job portal.
        </p>
      </div>

      {/* Benefit 4 */}
      <div className="flex flex-col items-center text-center">
        <div className="text-4xl mb-4">👔</div>
        <h3 className="font-semibold text-lg">Dedicated placement team</h3>
        <p className="text-gray-600 mt-2">
          Guiding and motivating you every step of the way.
        </p>
      </div>

      {/* Benefit 5 */}
      <div className="flex flex-col items-center text-center">
        <div className="text-4xl mb-4">💼</div>
        <h3 className="font-semibold text-lg">50+ Members placement team</h3>
        <p className="text-gray-600 mt-2">
          A dedicated team to help you get placed in your dream company.
        </p>
      </div>

      {/* Benefit 6 */}
      <div className="flex flex-col items-center text-center">
        <div className="text-4xl mb-4">📲</div>
        <h3 className="font-semibold text-lg">Job openings shared every day</h3>
        <p className="text-gray-600 mt-2">
          We send job openings daily to your WhatsApp directly.
        </p>
      </div>
    </div>

    {/* Buttons */}
    <div className="mt-12 flex justify-center gap-6">
      <button
        onClick={() => alert("We will contact you soon!")}
        className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-8 py-3 rounded-xl font-semibold"
      >
        Request callback
      </button>
      <button
        onClick={() => alert("Your booking for webinar is confirmed. Thank you!")}
        className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg"
      >
        Book a free webinar
      </button>
    </div>
  </div>
</section>
{/* end  */}



{/* Job Bootcamp Benefits Section */}
<section className="bg-black py-16">
  <div className="max-w-6xl mx-auto px-6 text-center">
    {/* Heading */}
    <h2 className="text-3xl font-bold text-white mb-12">Job Bootcamp benefits</h2>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {/* Benefit 1 */}
      <div className="bg-gray-900 p-6 rounded-2xl text-left shadow-lg hover:scale-105 transition-transform">
        <FaUsers className="text-green-400 text-4xl mb-4" />
        <h3 className="text-lg font-semibold text-white">1:1 expert session</h3>
        <p className="text-gray-400 mt-2">
          Connects theoretical understanding with practical implementation through their insights.
        </p>
      </div>

      {/* Benefit 2 */}
      <div className="bg-gray-900 p-6 rounded-2xl text-left shadow-lg hover:scale-105 transition-transform">
        <FaChalkboardTeacher className="text-blue-400 text-4xl mb-4" />
        <h3 className="text-lg font-semibold text-white">Expert faculty from MAANG</h3>
        <p className="text-gray-400 mt-2">
          Top-tier education enriched by practical knowledge and innovation.
        </p>
      </div>

      {/* Benefit 3 */}
      <div className="bg-gray-900 p-6 rounded-2xl text-left shadow-lg hover:scale-105 transition-transform">
        <FaLightbulb className="text-yellow-400 text-4xl mb-4" />
        <h3 className="text-lg font-semibold text-white">Projects & hackathons</h3>
        <p className="text-gray-400 mt-2">
          Hands-on learning to spark creative problem-solving.
        </p>
      </div>

      {/* Benefit 4 */}
      <div className="bg-gray-900 p-6 rounded-2xl text-left shadow-lg hover:scale-105 transition-transform">
        <FaBolt className="text-orange-400 text-4xl mb-4" />
        <h3 className="text-lg font-semibold text-white">Fastest doubt support</h3>
        <p className="text-gray-400 mt-2">
          Personalised assistance for a clear understanding of concepts.
        </p>
      </div>

      {/* Benefit 5 */}
      <div className="bg-gray-900 p-6 rounded-2xl text-left shadow-lg hover:scale-105 transition-transform">
        <FaVideo className="text-red-400 text-4xl mb-4" />
        <h3 className="text-lg font-semibold text-white">Self-paced classes</h3>
        <p className="text-gray-400 mt-2">
          Learn at your pace with practice and instant feedback.
        </p>
      </div>

    </div>
  </div>
</section>
{/* end of section */}



{/* Benefits Beyond Learning Section */}
<section className="bg-black py-16">
  <div className="max-w-6xl mx-auto px-6 text-center">
    
    {/* Heading */}
    <h2 className="text-3xl font-bold text-white mb-12">
      Benefits beyond learning
    </h2>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {/* Github Profile */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform">
        <FaGithub className="text-teal-400 text-4xl mb-4 mx-auto" />
        <h3 className="text-lg font-semibold text-white">Github profile</h3>
      </div>

      {/* LinkedIn Profile */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform">
        <FaLinkedin className="text-blue-400 text-4xl mb-4 mx-auto" />
        <h3 className="text-lg font-semibold text-white">LinkedIn profile</h3>
      </div>

      {/* Resume Writing */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform">
        <FaFileAlt className="text-yellow-400 text-4xl mb-4 mx-auto" />
        <h3 className="text-lg font-semibold text-white">Resume writing</h3>
      </div>

      {/* Soft Skills */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform sm:col-span-2 lg:col-span-1">
        <FaComments className="text-orange-400 text-4xl mb-4 mx-auto" />
        <h3 className="text-lg font-semibold text-white">Soft skills</h3>
        <p className="text-gray-400 mt-2">
          Master communication and salary negotiation skills.
        </p>
      </div>

      {/* Interview Preparation */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform sm:col-span-2 lg:col-span-1">
        <FaUserFriends className="text-pink-400 text-4xl mb-4 mx-auto" />
        <h3 className="text-lg font-semibold text-white">Interview preparation</h3>
        <p className="text-gray-400 mt-2">
          Mock interviews and expert sessions.
        </p>
      </div>

    </div>
  </div>
</section>
{/* end */}


<div><FaqSection/></div>
<div><Footer/></div>

</>
  );
};

export default FullStackWebDev;


