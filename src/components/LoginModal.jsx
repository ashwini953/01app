// import React from "react";


// export default function LoginModal({ isOpen, onClose }) {
//   if (!isOpen) return null; // Don't render if not open

//   return (
//     <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-60">
//       <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md relative">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
//         >
//           ✕
//         </button>

//         {/* Title */}
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//           Login to Your Account
//         </h2>

//         {/* Form */}
//         <form className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Email Address
//             </label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="Enter your password"
//               className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
//           >
//             Login
//           </button>
//         </form>

//         {/* Footer */}
//         <p className="text-center text-sm text-gray-600 mt-4">
//           Don’t have an account?{" "}
//           <span
//           className="text-orange-500 hover:underline cursor-pointer"
//           onClick={onSwitch}>
//             Sign up
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

import React from "react";

export default function LoginModal({ isOpen, onClose, onSwitch }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-60">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login to Your Account
        </h2>

        {/* Form */}
        <form
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()} // prevent refresh
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Don’t have an account?{" "}
          <span
            className="text-orange-500 hover:underline cursor-pointer"
            onClick={onSwitch}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}