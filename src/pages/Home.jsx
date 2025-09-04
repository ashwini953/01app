// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import Offerings from "../components/Offerings";
import IITCertifications from "../components/IITCertifications";
import NewLaunches from "../components/NewLaunchers";
import Fsection1 from "../components/Fsection1";
import WhyUsSection from "../components/WhyUsSection";
import Fsectiontable from "../components/Fsectiontable";
import AlumniSection from "../components/AlumniSection";
import TestimonialSection from "../components/TestimonialSection";
import LearningModelSection from "../components/LearningModelSection";
import Footer from "../components/Footer";


function Home() {
  return (
    <div>
      <div className="p-6 text-center bg-black"></div>
      <Hero />
      <Offerings />
      <IITCertifications />
      <NewLaunches />
      <Fsection1 />
      <WhyUsSection />
      <Fsectiontable />
      <AlumniSection />
      <TestimonialSection />
      <LearningModelSection />
      <Footer />
    </div>
  );
}

export default Home;