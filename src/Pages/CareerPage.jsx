import React, { useEffect, useState } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import Button from "../Components/Button";
import ButtonShapes from "../Components/ButtonShapes";
import ServiceCards from "../Components/ServiceCards";
import ReadMore from "../Components/ReadMore";
import { motion } from "framer-motion";
import ServiceLink from "../Components/ServiceLink";
import { useParams } from "react-router-dom";
import { careers } from "../data/careers";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import NewsLetterBar from "../Components/NewsLetterBar";
import CareerDetails from "../Components/CareerDetails";
import ApplyForm from "../Components/ApplyForm";
import NewsLetter from "../Sections/NewsLetter";
import Footer from "../Sections/Footer";
import Copy from "../Components/Copy";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";

const CareerPage = () => {
  const { careerId } = useParams();
  const career = careers.find((c) => String(c.id) === careerId);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useEffect(() => {
    const screenSize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", screenSize);
    return () => window.removeEventListener("resize", screenSize);
  }, []);

  const handleNav = () => {
    const section = document.getElementById("applyNow");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className=" mt-[7rem] lg:mt-[11rem]">
      <ContainerWidth>
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-10 px-0 sm:px-6 md:px-20">
            <div>
              <SvgBoxBlue2 color="#00FF54" />
              <div className="mt-4" />
              <Reveal>
                <h1 className="text-sm text-black font-medium uppercase tracking-widest">
                  CAREER AT STONES
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2 className=" text-3xl sm:text-[2.5rem] font-bold text-black   sm:leading-snug">
                    {career.title}
                  </h2>
                </Copy>
                <div>
                  <Copy>
                    <p className="text-base font-normal text-p_black max-w-[55ch] mt-4">
                      {career.shortDesc}
                    </p>
                  </Copy>
                </div>
                <div className=" mt-4 sm:mt-8" />

                <div className="my-6 md:my-0 ">
                  <Reveal>
                    <Button
                      className="capitalize text-[#dfe8fd] relative overflow-visible "
                      onClick={handleNav}
                    >
                      Apply Now
                    </Button>
                  </Reveal>
                </div>
              </div>
            </div>
            {/* <Reveal width="100%"> */}
            <div className="overflow-hidden">
              <div className="bg-light_teal w-full h-full p-6 md:p-20 flex items-center justify-center relative min-h-[20rem]">
                <div className="absolute -right-[8.7rem] -top-[1rem] h-full z-10 ">
                  <NewsLetterBar lastBoxColor="#074BEE" />
                </div>
                <div className=" w-full mx-auto">
                  <Copy>
                    <h2 className="font-semibold text-2xl mb-6">
                      Job Description
                    </h2>
                  </Copy>
                  <ul className="list-disc pl-6 space-y-3">
                    <Copy>
                      <li>
                        {career.jobType}, <span>{career.location}</span>{" "}
                        <span>{career.YOE} of Experience</span>
                      </li>
                    </Copy>
                    <Copy>
                      <li>Department: {career.department}</li>
                    </Copy>
                    <Copy>
                      <li>{career.positionsAvailable} Positions Available</li>
                    </Copy>
                  </ul>
                </div>
              </div>
            </div>
            {/* </Reveal> */}
          </div>
        </section>
      </ContainerWidth>

       {screenWidth <= 770 ? (
        <CareerDetails career={career} />
      ) : (
        <ContainerWidth>
          <CareerDetails career={career} />
        </ContainerWidth>
      )} 
      <ApplyForm />
       {screenWidth <= 770 ? (
        <NewsLetter />
      ) : (
        <ContainerWidth>
          <NewsLetter />
        </ContainerWidth>
      )} 
      <Footer />
    </div>
  );
};

export default CareerPage;
