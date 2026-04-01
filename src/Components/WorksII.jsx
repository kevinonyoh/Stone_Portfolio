import React, { useEffect, useState } from "react";
import { works } from "../data/works";
import ReadMore from "./ReadMore";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const WorksII = ({ projects = works, selected }) => {
  const [changeSlide, setChangeSlide] = useState(0);

  const DELAY = 6000;

  useEffect(() => {
    const interval = setInterval(() => {
      setChangeSlide((v) => v + 1);
    }, DELAY);

    return () => clearInterval(interval);
  }, []);

  const finalProjects = selected === "UI/UX Design" ? projects.filter((work) => work.name !== "Food Hybrid" && work.name !== "Bitexly") : projects;
  return (
    <ul className="space-y-16 md:space-y-20">
      {finalProjects.map((work) => {
        // ALL images for mobile carousel
        const allImages = Array.isArray(work.image)
          ? work.image.map((img) => img?.image?.[0] || img)
          : [work.image];

        // Only first 2 images for desktop
        const firstTwo = allImages.slice(0, 2);

        const totalSlides = allImages.length;
        const activeSlide = changeSlide % totalSlides;

        return (
          <li
            key={work.id}
            className="w-full bg-gray-100 pt-6 pb-10 p-4 md:p-10 rounded-xl shadow-sm"
          >
            {/* ---------------------------- */}
            {/* MOBILE CAROUSEL (below MD)  */}
            {/* ---------------------------- */}
            <div className=" flex md:hidden w-full rounded-xl overflow-hidden relative">
              <motion.div
                className="flex w-full"
                animate={{ x: `-${activeSlide * 100}%` }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {allImages.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={work.name}
                    className="w-full object-cover flex-shrink-0 rounded-xl "
                  />
                ))}
              </motion.div>

              {/* Dots */}

              {Array.isArray(work.image) && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {allImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setChangeSlide(i)}
                      className={`w-3 h-3 rounded-full transition ${
                        activeSlide === i ? "bg-blue scale-110" : "bg-white"
                      }`}
                    ></button>
                  ))}
                </div>
              )}
            </div>

            {/* ---------------------------- */}
            {/* DESKTOP 2-GRID (md and up)   */}
            {/* ---------------------------- */}
            <div className="hidden md:grid grid-cols-2 gap-10">
              {firstTwo.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={work.name}
                  className="rounded-xl object-cover"
                />
              ))}
            </div>

            {/* TEXT SECTION */}
            <div className="w-full flex gap-4 flex-col md:flex-row items-start md:items-center justify-between mt-6">
              <div className="flex items-center gap-4">
                <h3 className="text-xl font-semibold ">{work.name}</h3>
                <p className="bg-gray-200 font-semibold text-xs text-gray-700 rounded-lg p-2 capitalize text-nowrap">
                  {work.about}
                </p>{" "}
              
              </div>

              <motion.div
                initial="initial"
                whileHover={"hovered"}
                className="text-nowrap w-fit -mt-2 md:mt-4"
              >
                <Link to={`/our_works/${work.id}`}>
                  <ReadMore swapColor="text-blue" text="View Details" />
                </Link>
              </motion.div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default WorksII;
