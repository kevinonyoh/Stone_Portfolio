import React, { useRef } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import Stats from "../Components/Stats";
import { useScroll, useTransform, motion } from "framer-motion";
import ReadMore from "../Components/ReadMore";
import AboutUsCarousel from "../Components/AboutUsCarousel";
import Copy from "../Components/Copy";
import MissionBar from "../Components/MissionBar";
import { Link } from "react-router-dom";
import MissionBarVertical from "../Components/MissionBarVertical";

const AboutUs = () => {
  const images = ["/assets/Images/aboutus1.webp", "/assets/Images/aboutus2.webp", "/assets/Images/aboutus3.webp"];
  const scrollRef = useRef(null);

  const { scrollYProgress } = useScroll(
    scrollRef.current
      ? { target: scrollRef, offset: ["start end", "end start"] }
      : {}
  );

  const y1 = useTransform(scrollYProgress || [0], [0, 1], ["-10%", "10%"]);
  const y2 = useTransform(scrollYProgress || [0], [0, 1], ["-10%", "10%"]);
  const y3 = useTransform(scrollYProgress || [0], [0, 1], ["-10%", "10%"]);

  const y4 = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);

  const transforms = [y1, y2, y3];

  return (
    <ContainerWidth>
      <div id="about_us" className="h-1" />
      <section className="mt-10 md:mt-[7em]">
        {/* Text Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <Reveal>
              <h1 className="text-sm text-black font-medium tracking-[.4rem]">
                ABOUT US
              </h1>
            </Reveal>
            <div>
              <Copy>
                <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] sm:leading-tight text-balance">
                  We are a digital brand and an innovation driven company.
                </h2>
              </Copy>
            </div>
          </div>
          <div className="flex items-center justify-end ">
            <div>
              <Copy>
                <h2 className="text-2xl sm:text-4xl font-bold text-black max-w-[25ch]">
                  The Era of Technology.
                </h2>
              </Copy>
              <div>
                <Copy>
                  <p className="text-base font-normal text-p_black max-w-[55ch] mt-0 sm:mt-5">
                    We create digital strategy experiences based on business
                    analysis. Stones helps small to enterprise level businesses
                    to elevate beyond competition and take their brands to new
                    heights.
                  </p>
                </Copy>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <Reveal width="100%">
            {typeof window !== "undefined" && window.innerWidth >= 1024 ? (
              <div
                ref={scrollRef}
                className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-h-[28rem] overflow-hidden"
              >
                {images.map((img, idx) => (
                  <div key={idx} className="relative h-[26.28rem]">
                    {idx === images.length - 1 && (
                      <div className="z-10 absolute right-0 top-0">
                        <MissionBarVertical />
                      </div>
                    )}
                    <motion.img
                      src={img}
                      loading="lazy"
                      decoding="async"
                      alt={`About us image ${idx + 1}`}
                      className="w-full h-[28rem] object-cover flex-shrink-0 scale-125"
                      style={{ y: y4 }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <AboutUsCarousel />
            )}
          </Reveal>
        </div>

        <div className="relative">
          <div className="sticky top-10 grid grid-cols-1 md:grid-cols-2 mt-5 sm:mt-10 gap-6 px-4 sm:px-6 md:px-20">
            <Stats />
            <div className="flex items-center justify-start md:justify-end ">
              <motion.div
                initial="initial"
                whileHover={"hovered"}
                className=" max-w-fit"
              >
                <Link to="/about_us">
                  <ReadMore swapColor="text-blue" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </ContainerWidth>
  );
};

export default AboutUs;
