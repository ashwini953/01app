

import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { FaLayerGroup, FaChartLine, FaRobot, FaDatabase } from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [openDropdown, setOpenDropdown] = useState(null); // which dropdown is open
  const { user, logout } = useAuth();

  // Ref for dropdowns
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (menu) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/">
              <img src="/logo.png" alt="logo" className="w-40 h-9" />
            </Link>

            {/* Desktop Menu */}
            <div
              ref={dropdownRef}
              className="hidden md:flex items-center space-x-6 font-bold text-[15px]"
            >
              {/* Job Bootcamp Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("jobBootcamp")}
                  className="text-gray-700 hover:text-orange-500"
                >
                  Job Bootcamp
                </button>
                {openDropdown === "jobBootcamp" && (
                  <div className="absolute right-0 px-4 py-2 mt-2 bg-white rounded-lg text-gray-700 shadow-lg w-100 h-70">
                    <p className="py-2">For Graduates</p>
                    <Link
                      to="/fullstack-webdev"
                      className="text-gray-700 hover:text-orange-500"
                    >
                      <div className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 cursor-pointer">
                        <FaLayerGroup className="text-orange-500 text-xl" />
                        <span>Full Stack Web Development with GenAI</span>
                      </div>
                      <p className="px-6 text-sm text-gray-700">
                        Certified by Coding Ninjas
                      </p>
                    </Link>
                    <br />
                    <br />
                    <hr className="text-gray-200 py-2" />
                    <div className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 cursor-pointer  hover:text-orange-500">
                      <FaChartLine className="text-blue-500 text-xl" />
                      <span>Data Analytics with GenAI</span>
                    </div>
                    <p className="px-6 text-sm text-gray-700">
                      Certified by Coding Ninjas
                    </p>
                  </div>
                )}
              </div>

              {/* New Launches */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("launches")}
                  className="hover:text-orange-500 flex items-center  px-3 py-1 rounded-md"
                >
                  New Launches <span className="ml-1"></span>
                </button>
                {openDropdown === "launches" && (
                  <div className="absolute top-full left-0 mt-2 w-[420px] bg-white rounded-xl shadow-lg p-5 w-200 h-100 z-50">
                    <h3 className="text-sm font-semibold text-gray-500 mb-4">
                      For graduates
                    </h3>

                    {/* Item 1 */}
                    <div className="flex items-start space-x-4 mb-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg">
                      <GiArtificialIntelligence className="text-orange-500 text-3xl" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Advanced Certification in GenAI & Multi Agent Systems
                        </p>
                        <p className="text-sm text-blue-500">
                          Certified by Coding Ninjas
                        </p>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="flex items-start space-x-4 mb-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg">
                      <FaRobot className="text-purple-500 text-3xl" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Advanced Certification in GenAI for Non-tech
                          Professionals
                        </p>
                        <p className="text-sm text-blue-500">
                          Certified by Coding Ninjas
                        </p>
                      </div>
                    </div>

                    {/* Item 3 */}
                    <div className="flex items-start space-x-4 cursor-pointer hover:bg-gray-50 p-2 rounded-lg">
                      <FaDatabase className="text-green-500 text-3xl" />
                      <div>
                        <p className="font-medium text-gray-800">
                          Advanced Certification in Data Science with GenAI
                        </p>
                        <p className="text-sm text-blue-500">
                          Certified by Coding Ninjas
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* IIT Certifications Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("iitCerts")}
                  className="text-gray-700 hover:text-orange-500"
                >
                  IIT Certifications
                </button>
                {openDropdown === "iitCerts" && (
                  <div className="absolute right-0 mt-3 bg-white rounded-lg shadow-lg text-xl h-100 w-300 p-6 grid grid-cols-3 gap-6 z-50 py-3 px-2">
                    {/* Category Section */}
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-3 py-3">
                        Category
                      </h4>
                      <ul className="space-y-3 text-sm">
                        <li className="cursor-pointer hover:text-orange-500">
                          For Graduates
                        </li>
                        <li className="cursor-pointer hover:text-orange-500">
                          For College Students
                        </li>
                      </ul>
                    </div>

                    {/* IIT Guwahati Section */}
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-3 py-3">
                        E&ICT Academy, IIT Guwahati
                      </h4>
                      <ul className="space-y-3 text-sm">
                        <li className="hover:text-orange-500 cursor-pointer">
                          PG Certification in Data Analytics with GenAI
                        </li>
                      </ul>
                    </div>

                    {/* IIT Madras Section */}
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-3 py-3">
                        IITM Pravartak, TIH IIT Madras
                      </h4>
                      <ul className="space-y-3 text-sm">
                        <li className="hover:text-orange-500 cursor-pointer">
                          Advanced Certification in GenAI for Non-Tech
                          Professionals
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Auth Buttons */}
              {!user ? (
                <Link
                  to="/login"
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                >
                  Login
                </Link>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-600"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-red-400"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 focus:outline-none"
              >
                ☰
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
