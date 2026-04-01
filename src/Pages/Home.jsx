import React, { useEffect, useState } from "react";
import Hero from "../Sections/Hero";
import PageTransition from "../Components/PageTransition";
import Navbar from "../Components/Navbar";
import AboutUs from "../Sections/AboutUs";
import Mission from "../Sections/Mission";
import Services from "../Sections/Services";
import Process from "../Sections/Process";
import WhatCustomerSays from "../Sections/WhatCustomerSays";
import Blogs from "../Sections/Blogs";
import NewsLetter from "../Sections/NewsLetter";
import Footer from "../Sections/Footer";
import ContainerWidth from "../Components/ContainerWidth";
import ClientProjects from "../Components/ClientProjects";
import { useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation()
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useEffect(() => {
    const screenSize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", screenSize);
    return () => window.removeEventListener("resize", screenSize);
  }, []);
  useEffect(() => {
  if (location.state?.scrollToTestimonial) {
    const section = document.getElementById("testimonial");
    if (section) {
      setTimeout(() => {
        section.scrollIntoView({ behavior: "smooth" });
      }, 300); // wait for page DOM to fully mount
    }
  }
}, [location]);
  return (
    <>
      <Navbar background="transparent" />
      <div>
        <Hero />
        <div className="overflow-x-auto scrollbar-hide bg-[#16161C] -mt-4">
          <ContainerWidth>
            <ClientProjects />
          </ContainerWidth>
        </div>
        <AboutUs />
        <Mission />
        <Services />
        <Process />
        <div id="testimonial">
          <WhatCustomerSays />
        </div>
        <Blogs />
        {screenWidth <= 770 ? (
          <NewsLetter />
        ) : (
          <ContainerWidth>
            <NewsLetter />
          </ContainerWidth>
        )}
        <Footer />
      </div>
    </>
  );
};

export default Home;
