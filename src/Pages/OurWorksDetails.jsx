import React, { useEffect, useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import ContainerWidth from "../Components/ContainerWidth";
import { works } from "../data/works";
import { motion } from "framer-motion";
import Reveal from "../Components/Reveal";
import Footer from "../Sections/Footer";
import ReadMore from "../Components/ReadMore";
import { useSelector } from "react-redux";
import DetailsInDesign from "../Components/DetailsInDesign";

const OurWorksDetails = () => {
  const { workId } = useParams();
  const selectedTab = useSelector((state) => state.text.value);
  console.log("Selected Tab in OurWorksDetails:", selectedTab);
  const project = works.find((work) => String(work.id) === workId);
  const slideRef = useRef();

  const hasSlides = Array.isArray(project.image) && project.image.length > 0;
  const images = hasSlides ? project.image : [project.image];

  const [currentlyShowing, setCurrentlyShowing] = useState(0);

  const DELAY = 6000;

  useEffect(() => {
    if (!hasSlides) return;

    const interval = setInterval(() => {
      setCurrentlyShowing((pv) => (pv + 1 >= images.length ? 0 : pv + 1));
    }, DELAY);

    return () => clearInterval(interval);
  }, [images.length, hasSlides]);

  // useEffect(() => {
  //   slideRef.current?.scrollIntoView({
  //     behavior: "smooth",
  //     inline: "center",
  //     block: "nearest",
  //   });
  // }, [currentlyShowing]);

  useEffect(() => {
    if (!slideRef.current) return;

    const el = slideRef.current;
    const container = el.parentElement;

    if (!container) return;

    const elLeft = el.offsetLeft;
    const elWidth = el.offsetWidth;
    const containerWidth = container.clientWidth;

    container.scrollTo({
      left: elLeft - containerWidth / 2 + elWidth / 2,
      behavior: "smooth",
    });
  }, [currentlyShowing]);

  return (
    <>
      <div className="pt-[7rem] md:pt-[8rem] pb-20">
        <ContainerWidth>
          <section>
            <div className="mt-6">
              <div className="w-fit">
                <Link to={`/our_works`} className="inline w-fit">
                  <ReadMore swapColor="text-blue" text="Go back" />
                </Link>
              </div>
            </div>
            <h2 className="text-3xl sm:text-[2.5rem] font-bold text-black leading-snug sm:leading-tight mt-2">
              Project Overview
            </h2>

            <div className="  mt-10 grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* LEFT SIDE: SLIDER + THUMBNAILS */}
              <div>
                <div className="w-full max-h-[400px] overflow-hidden rounded-xl">
                  <motion.div
                    className="flex w-full "
                    animate={{ x: `-${currentlyShowing * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  >
                    {images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        loading="lazy"
                        decoding="async"
                        alt={`${project.name}-slide-${i}`}
                        className="w-full rounded-xl h-full max-h-[300px] md:max-h-[420px] object-contain flex-shrink-0"
                      />
                    ))}
                  </motion.div>
                </div>

                {/* THUMBNAILS */}
                {hasSlides &&
                  selectedTab !== "UI/UX Design" &&
                  selectedTab !== "All" && (
                    <ul className="flex gap-4 w-full mt-10 overflow-x-hidden overflow-y-hidden p-2">
                      {images.map((image, idx) => (
                        <li
                          key={idx}
                          ref={currentlyShowing === idx ? slideRef : null}
                        >
                          <img
                            src={image}
                            loading="lazy"
                            decoding="async"
                            alt={`slide-${idx}`}
                            onClick={() => setCurrentlyShowing(idx)}
                            className={`rounded-xl max-w-24 h-24 object-cover cursor-pointer transition
              ${
                currentlyShowing === idx
                  ? "border-4 border-red-500 scale-105"
                  : "opacity-60 scale-100"
              }
            `}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
              </div>

              {/* RIGHT SIDE: TEXTS */}
              <motion.div className="w-full shadow-none">
                <div>
                  <Reveal>
                    <span className="uppercase text-[#074BEE] font-semibold">
                      {project.about}
                    </span>
                  </Reveal>
                </div>

                <div>
                  <Reveal>
                    <h1 className="text-2xl md:text-4xl font-semibold">
                      {project.name}
                    </h1>
                  </Reveal>
                </div>

                <div className="space-y-5 w-full">
                  <Reveal width="100%">
                    <p className="text-[#232536] font-normal w-full">
                      {project.desc[0]}
                    </p>
                    <p className="text-[#232536]   font-normal w-full mt-5">
                      {project.desc[1]}
                    </p>{" "}
                  </Reveal>
                </div>
                {project.link && (
                  <motion.div
                    initial="initial"
                    whileHover={"hovered"}
                    className="text-nowrap w-fit md:-mt-6 -mt-2"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ReadMore swapColor="text-blue" text="Visit site" />
                    </a>
                  </motion.div>
                )}
              </motion.div>
              <div>
                {selectedTab === "UI/UX Design" ||
                  (selectedTab === "All" && (
                    <>
                      <h2 className="text-3xl sm:text-[2.2rem] font-bold text-black leading-snug sm:leading-tight mb-6 ">
                        Details In Design 🎯
                      </h2>
                      <motion.div
                        className="flex w-full"
                        animate={{ x: `-${currentlyShowing * 100}%` }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                      >
                        {images.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            loading="lazy"
                            decoding="async"
                            alt={`${project.name}-slide-${i}`}
                            className="w-full rounded-xl h-full max-h-[300px] md:max-h-[420px] object-contain flex-shrink-0"
                          />
                        ))}
                      </motion.div>
                    </>
                  ))}
                {hasSlides &&
                  (selectedTab === "UI/UX Design" || selectedTab === "All") && (
                    <ul className="flex gap-4 w-full mt-10 overflow-x-hidden overflow-y-hidden p-2">
                      {images.map((image, idx) => (
                        <li
                          key={idx}
                          ref={currentlyShowing === idx ? slideRef : null}
                        >
                          <img
                            src={image}
                            loading="lazy"
                            decoding="async"
                            alt={`slide-${idx}`}
                            onClick={() => setCurrentlyShowing(idx)}
                            className={`rounded-xl max-w-24 h-24 object-cover cursor-pointer transition
          ${
            currentlyShowing === idx
              ? "border-4 border-red-500 scale-105"
              : "opacity-60 scale-100"
          }
        `}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
              </div>
            </div>
            <div>
              {(selectedTab === "UI/UX Design" || selectedTab === "All") &&
                project.landing && (
                  <div>
                    <h2 className="text-3xl sm:text-[2.2rem] font-bold text-black leading-snug sm:leading-tight mt-16 mb-6">
                      Full Preview 🔥
                    </h2>
                    <div>
                      <img
                        src={project.landing}
                        loading="lazy"
                        className="max-w-[1100px] mx-auto w-full"
                        decoding="async"
                        alt={project.name}
                      />
                    </div>
                  </div>
                )}
            </div>
          </section>
        </ContainerWidth>
      </div>
      <Footer />
    </>
  );
};

export default OurWorksDetails;
