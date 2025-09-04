// LearningModelSection.jsx
import { FaRocket } from "react-icons/fa";

export default function LearningModelSection() {
  return (
    <section className="bg-white py-16 px-6 md:px-20">
      {/* Title */}
      <div className="flex items-center gap-3 mb-10">
        <FaRocket className="text-orange-500 text-2xl" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          A 3-stage learning model to turn you into a Coding Ninja
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Side */}
        <div className="relative pl-6 border-l-2 border-gray-300 space-y-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Learn</h3>
            <p className="text-gray-600">
              Experience seamless learning with problem solving modules,
              leaderboard and awards.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800">Excel</h3>
            <p className="text-gray-600">
              Track your skill level and make meaningful progress for you to
              grow.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800">Standout</h3>
            <p className="text-gray-600">
              Standout to recruiters, showcase ratings, get feedback and
              interview insights.
            </p>
          </div>
        </div>

        {/* Right Side Card */}
        <div className="bg-white shadow-xl rounded-2xl border p-6">
          {/* Tabs */}
          <div className="flex gap-3 flex-wrap mb-6">
            <button className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-full">
              Java
            </button>
            <button className="px-4 py-2 bg-orange-500 text-white font-medium rounded-full">
              Programming fundamentals
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-full">
              Data structures & algorithms
            </button>
          </div>

          {/* Problems List + Skill Meter */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="bg-gray-50 border rounded-lg p-3">
                <h4 className="font-semibold text-gray-800">Loops</h4>
                <p className="text-sm text-gray-600">7 problems solved</p>
              </div>
              <div className="bg-gray-50 border rounded-lg p-3">
                <h4 className="font-semibold text-gray-800">Binary indexed tree</h4>
                <p className="text-sm text-gray-600">7 problems solved</p>
              </div>
              <div className="bg-gray-50 border rounded-lg p-3">
                <h4 className="font-semibold text-gray-800">Hash Table</h4>
                <p className="text-sm text-gray-600">7 problems solved</p>
              </div>
              <div className="bg-gray-50 border rounded-lg p-3">
                <h4 className="font-semibold text-gray-800">Linked List</h4>
                <p className="text-sm text-gray-600">7 problems solved</p>
              </div>
              <div className="bg-gray-50 border rounded-lg p-3">
                <h4 className="font-semibold text-gray-800">Segment Trees</h4>
                <p className="text-sm text-gray-600">7 problems solved</p>
              </div>
            </div>

            {/* Skill Meter Box */}
            <div className="flex flex-col justify-between">
              <div className="bg-white border shadow rounded-lg p-4 text-center">
                <h4 className="font-semibold text-gray-800">Skill Meter</h4>
                <p className="text-sm text-gray-600">Track your progress</p>
              </div>

              {/* Badge */}
              <div className="bg-yellow-50 border rounded-lg p-6 text-center mt-4">
                <h3 className="text-lg font-semibold text-gray-800">🏆 Sensei</h3>
                <p className="text-sm text-gray-600">
                  Earned for consistent learning
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}