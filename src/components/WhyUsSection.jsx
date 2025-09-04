import { FaUserFriends, FaChalkboardTeacher, FaBriefcase } from "react-icons/fa";

export default function WhyUsSection() {
  return (
    <section className="relative bg-[#0c0c1d] text-white py-20 px-6 lg:px-20 overflow-hidden">
      {/* Background Text */}
      <h1 className="absolute top-10 left-1/2 -translate-x-1/2 text-[9rem] font-extrabold text-transparent stroke-text select-none">
        WHY US
      </h1>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center mt-37 ">
        {/* Faculty Video/Image Card */}
        <div className="flex justify-center">
          <div className="bg-[#1a1a2e] rounded-2xl shadow-lg overflow-hidden w-[300px]">
            <img
              src="public/Ankush_Singla.webp"
              alt="Faculty"
              className="w-full h-[350px] object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold">Ankush Singla</h3>
              <p className="text-gray-400 text-sm">
                Co-Founder of Coding Ninjas | Mentor
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="bg-[#123456] p-3 rounded-lg">
              <FaUserFriends className="text-teal-400 text-2xl" />
            </div>
            <p className="text-lg font-semibold">
              Fastest 1:1 doubt support
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="bg-[#123456] p-3 rounded-lg">
              <FaChalkboardTeacher className="text-blue-400 text-2xl" />
            </div>
            <p className="text-lg font-semibold">
              Stanford/IIT/MAANG faculty
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="bg-[#123456] p-3 rounded-lg">
              <FaBriefcase className="text-orange-400 text-2xl" />
            </div>
            <p className="text-lg font-semibold">Placement assistance</p>
          </div>
        </div>
      </div>
    </section>
  );
}