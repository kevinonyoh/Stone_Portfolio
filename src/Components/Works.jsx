import React, { useEffect, useState } from "react";
import { works } from "../data/works";
import ReadMore from "./ReadMore";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { Link } from "react-router-dom";

const Works = ({ projects = works }) => {
  const [changeSlide, setChangeSlide] = useState(0);

  const carouselSlides = {
    1: [
      "/assets/Images/visarocraft.png",
      "/assets/Images/visarocraft2.png",
      "/assets/Images/visarocraft3.png",
      "/assets/Images/visarocraft4.png",
      "/assets/Images/visarocraft5.png",
    ], // Visarocraft
    4: ["/assets/Images/paylab.png", "/assets/Images/paylabIII.png"], // Paylab Mobile App
    6: [
      "/assets/Images/coopride.png",
      "/assets/Images/coopride2.png",
      "/assets/Images/coopride3.png",
      "/assets/Images/coopride4.png",
    ], // CoopRide
    11: [
      "/assets/Images/sgt.png",
      "/assets/Images/sgt2.png",
      "/assets/Images/sgt3.png",
    ], // SGT Learning
  };

  const DELAY = 6000;

  useEffect(() => {
    const interval = setInterval(() => {
      setChangeSlide((pv) => pv + 1);
    }, DELAY);
    return () => clearInterval(interval);
  }, []);

  return (
    <ul className=" space-y-16 md:space-y-20">
      {projects.map((work, idx) => {
        const slides = carouselSlides[work.id];
        const totalSlides = slides ? slides.length : 0;
        const activeSlide = slides ? changeSlide % totalSlides : 0;

        return (
          <li
            key={work.id}
            className={` w-full flex justify-between items-center gap-6 md:gap-12 ${
              (idx + 1) % 2 !== 0
                ? " flex-col md:flex-row"
                : " flex-col md:flex-row-reverse"
            }`}
          >
            <motion.div
              className="w-full max-w-[30.7rem]  rounded-xl "
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ ease: "easeInOut" }}
            >
              <div className="w-full overflow-hidden rounded-xl ">
                {slides ? (
                  <div className="relative w-full shadow-md">
                    <motion.div
                      className="flex w-full "
                      animate={{ x: `-${activeSlide * 100}%` }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    >
                      {slides.map((slide, i) => (
                        <img
                          src={slide}
                          alt=""
                          className="object-cover object-center w-full flex-shrink-0 "
                          key={`${i}-slides`}
                        />
                      ))}
                    </motion.div>

                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2">
                      {slides.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setChangeSlide(i)}
                          className={`w-3 h-3 rounded-full transition ${
                            activeSlide === i
                              ? "bg-blue scale-110"
                              : "bg-slate-100"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <img src={work.image} alt={work.name} />
                )}
              </div>
            </motion.div>

            <motion.div className="w-full shadow-none">
              <div>
                <Reveal>
                  <span className="uppercase text-[#074BEE]  font-semibold">
                    {work.about}
                  </span>
                </Reveal>
              </div>
              <div>
                <Reveal>
                  <h1 className=" text-xl md:text-4xl  font-semibold">
                    {work.name}
                  </h1>
                </Reveal>
              </div>
              <div className="space-y-5 w-full">
                <Reveal width="100%">
                  <p className="text-[#232536] font-normal w-full">
                    {work.desc[0]}
                  </p>
                  <p className="text-[#232536] font-normal w-full mt-5">
                    {work?.desc[1]}
                  </p>
                </Reveal>
              </div>
              <motion.div
                initial="initial"
                whileHover={"hovered"}
                className=" text-nowrap w-fit -mt-2 md:mt-4"
              >
                <Link
                  to={`/our_works/${work.id}`}
                  className="inline-block w-full"
                >
                  <ReadMore swapColor="text-blue" text="View Details" />
                </Link>
              </motion.div>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
};

export default Works;
