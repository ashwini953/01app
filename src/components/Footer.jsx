import React from "react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      {/* Main Footer Section */}
      <footer className="bg-[#111111] text-gray-300 pt-12 pb-6">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-t border-gray-700 pt-10">
            {/* Contact Us */}
            <div>
              <img
                src="./public/logo.png"
                alt="Coding Ninjas"
                className="h-10 mb-4"
              />
              <h3 className="font-semibold text-white mb-3">Contact us</h3>
              <p className="text-sm">📞 1800-123-3598</p>
              <p className="text-sm">✉️ contact@codingninjas.com</p>

              <h3 className="mt-5 font-semibold text-white mb-2">Our offerings</h3>
              <p className="text-sm">Coding Ninjas Job Bootcamp</p>
              <p className="text-sm">Code 360</p>
            </div>

            {/* Coding Ninjas */}
            <div>
              <h3 className="font-semibold text-white mb-4">Coding Ninjas</h3>
              <ul className="space-y-2 text-sm">
                <li>Careers</li>
                <li>Privacy policy</li>
                <li>Terms & conditions</li>
                <li>Pricing & refund policy</li>
                <li>Bug bounty</li>
                <li>Review</li>
                <li>Press release</li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-semibold text-white mb-4">Products</h3>
              <ul className="space-y-2 text-sm">
                <li>Job Bootcamp</li>
                <li>Code 360</li>
                <li>Professional Certifications</li>
                <li>Student Certifications</li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h3 className="font-semibold text-white mb-4">Community</h3>
              <ul className="space-y-2 text-sm">
                <li>10X Club</li>
                <li>Student Chapters</li>
                <li>Hire from us</li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-10 flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6">
            <p className="text-sm">Copyright © Sunrise Mentors Pvt. Ltd.</p>
            <div className="flex gap-5 text-lg mt-4 md:mt-0">
              <FaInstagram className="hover:text-white cursor-pointer" />
              <FaFacebookF className="hover:text-white cursor-pointer" />
              <FaLinkedinIn className="hover:text-white cursor-pointer" />
              <FaTwitter className="hover:text-white cursor-pointer" />
              <FaYoutube className="hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>

      {/* Important Links Section (AFTER footer) */}
      <section className="bg-[#1a1a1a] text-gray-300 py-12 h-110">
        <div className="container mx-auto px-6 lg:px-20">
          <h2 className="text-white text-xl font-semibold text-lg mb-6">Important Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Job Bootcamp */}
            <div>
              <h3 className="font-semibold text-white mb-3 text-sm">
                Job Bootcamp for professionals
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Web Development Bootcamp (MERN & Springboot)</a></li>
                <li><a href="#" className="hover:underline">Data Analytics Job Bootcamp</a></li>
              </ul>
            </div>

            {/* IIT Certifications for Professionals */}
            <div>
              <h3 className="font-semibold text-white mb-3 text-sm">
                IIT Certifications for Professionals
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">PG Certification in Data Analytics by E&ICT Academy, IIT Guwahati</a></li>
                <li><a href="#" className="hover:underline">PG Certification in Data Science by E&ICT Academy, IIT Guwahati</a></li>
                <li><a href="#" className="hover:underline">Generative AI for Non-Tech Professionals by IITM Pravartak, TIH IIT Madras</a></li>
              </ul>
            </div>

            {/* IIT Certifications for Students */}
            <div>
              <h3 className="font-semibold text-white mb-3 text-sm">
                IIT Certifications for Students
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Training & Internship Certification in Data Analytics by E&ICT Academy, IIT Guwahati</a></li>
                <li><a href="#" className="hover:underline">Training & Internship Certification in Advanced DSA by IITM Pravartak, TIH IIT Madras</a></li>
                <li><a href="#" className="hover:underline">Training & Internship Certification in Full Stack Development with Generative AI + DSA by IITM Pravartak, TIH IIT Madras</a></li>
              </ul>
            </div>

            {/* New Launches */}
            <div>
              <h3 className="font-semibold text-white mb-3 text-sm">
                Our New Launches
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Advanced Certification in GenAI & Multi Agent Systems</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}