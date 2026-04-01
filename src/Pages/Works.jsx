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
import Copy from "../Components/Copy";
import AboutWorks from "../Components/AboutWorks";
import Footer from "../Sections/Footer";
import NewsLetter from "../Sections/NewsLetter";
import { useDispatch } from "react-redux";
import { setText } from "../tabSlice";

const Works = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useEffect(() => {
    const screenSize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", screenSize);
    return () => window.removeEventListener("resize", screenSize);
  }, []);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setText("All"));
  }, [dispatch]);
  return (
    <>
      <div className="bg-light_teal  pt-[7rem] md:pt-[10rem] pb-20">
        <ContainerWidth>
          <section>
            <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-4">
              <div>
                <Reveal>
                  <h1 className="text-sm text-black font-medium uppercase tracking-widest">
                    OUR SERVICES
                  </h1>
                </Reveal>
                <div>
                  <Copy>
                    <h2 className=" text-3xl sm:text-[2.5rem] font-bold text-black  leading-snug sm:leading-tight">
                      No jargon, no hard sell. Just bespoke websites, Mobile
                      apps(iOS and android) Designs that bring results.
                    </h2>
                  </Copy>
                  <div>
                    <Copy>
                      <p className="text-base font-normal text-p_black max-w-[55ch] mt-5">
                        From inspiration to click, our multi-skilled team will
                        keep a watchful eye over every aspect of your web
                        design, mobile app development and designs.
                      </p>
                    </Copy>
                  </div>
                  <div className=" mt-4 sm:mt-8" />

                  <Reveal>
                    <Button
                      className="capitalize text-[#dfe8fd] relative overflow-visible"
                      onClick={() =>
                        document.getElementById("works")?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        })
                      }
                    >
                      View Projects
                    </Button>
                  </Reveal>
                </div>
              </div>
              <div className="place-content-center">
                <motion.div initial="initial" whileHover={"hovered"}>
                  <ServiceLink swapColor="#232536" text="UI/UX Design" />
                </motion.div>
                <motion.div initial="initial" whileHover={"hovered"}>
                  <ServiceLink swapColor="#232536" text="Web development" />
                </motion.div>
                <div className="my-2" />
                <motion.div initial="initial" whileHover={"hovered"}>
                  <ServiceLink
                    swapColor="#232536"
                    text="Mobile app development"
                  />
                </motion.div>
                <div className="my-2" />

                <div className="my-2" />
                <motion.div initial="initial" whileHover={"hovered"}>
                  <ServiceLink
                    swapColor="#232536"
                    text="Graphic design & Branding"
                  />
                </motion.div>
                <div className="my-2" />
                <motion.div initial="initial" whileHover={"hovered"}>
                  <ServiceLink
                    swapColor="#232536"
                    text="Quality Assurance Testing"
                  />
                </motion.div>
              </div>
            </div>
          </section>
        </ContainerWidth>
      </div>
      <AboutWorks />
      {screenWidth <= 770 ? (
        <NewsLetter />
      ) : (
        <ContainerWidth>
          <NewsLetter />
        </ContainerWidth>
      )}
      <Footer />
    </>
  );
};

export default Works;
