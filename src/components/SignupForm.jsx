// import React from "react";

// const SignupForm = ({ onClose }) => {
//   return (
//     <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-96 relative">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
//         >
//           ✖
//         </button>

//         {/* Heading */}
//         <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
//           Create an Account
//         </h2>

//         {/* Signup Form */}
//         <form className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-600">
//               Full Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter your name"
//               className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-600">
//               Email
//             </label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-600">
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="Enter your password"
//               className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-600">
//               Confirm Password
//             </label>
//             <input
//               type="password"
//               placeholder="Re-enter your password"
//               className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition font-semibold"
//           >
//             Sign Up
//           </button>
//         </form>

//         {/* Already have an account */}
//         <p className="text-center text-sm text-gray-600 mt-4">
//           Already have an account?{" "}
//           <span className="text-orange-500 hover:underline cursor-pointer" onClick={onSwitch}>
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SignupForm;

import React from "react";

const SignupForm = ({ onClose, onSwitch }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          ✖
        </button>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create an Account
        </h2>

        {/* Signup Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Re-enter your password"
              className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition font-semibold"
          >
            Sign Up
          </button>
        </form>

        {/* Already have an account */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <span
            className="text-orange-500 hover:underline cursor-pointer"
            onClick={onSwitch}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;


