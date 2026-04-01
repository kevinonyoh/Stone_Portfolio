import React, { useEffect, useRef, useState } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import { useScroll, useTransform, motion } from "framer-motion";
import AboutUsCarousel from "../Components/AboutUsCarousel";
import MissionBar from "../Components/MissionBar";
import Story from "../Sections/Story";
import Expertise from "../Sections/Expertise";
import Vision from "../Sections/Vision";
import Team from "../Sections/Team";
import NewsLetter from "../Sections/NewsLetter";
import Footer from "../Sections/Footer";
import Copy from "../Components/Copy";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";

const AboutUs = () => {
  const images = ["/assets/Images/aboutus1.webp", "/assets/Images/aboutus2.webp", "/assets/Images/aboutus3.webp"];
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll(
    scrollRef.current
      ? { target: scrollRef, offset: ["start end", "end start"] }
      : {},
  );

  const y1 = useTransform(scrollYProgress || [0], [0, 1], ["-10%", "10%"]);
  const y2 = useTransform(scrollYProgress || [0], [0, 1], ["-10%", "10%"]);
  const y3 = useTransform(scrollYProgress || [0], [0, 1], ["-10%", "10%"]);

  const y4 = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);

  const transforms = [y1, y2, y3];

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useEffect(() => {
    const screenSize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", screenSize);
    return () => window.removeEventListener("resize", screenSize);
  }, []);

  return (
    <>
      <ContainerWidth>
        <section className=" mt-[7rem] lg:mt-[10rem] ">
          <div>
            <div>
              <SvgBoxBlue2 color="#D4FFE2" />
              <div className="mt-4" />
              <Reveal>
                <h1 className="text-sm text-black font-medium tracking-[.4rem]">
                  ABOUT US
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <div>
                    <h2 className=" leading-snug sm:leading-tight text-3xl sm:text-5xl font-bold text-black max-w-[23ch] ">
                      A globally recognized, award-winning company serving
                      hundreds of users.
                    </h2>
                  </div>
                </Copy>
                <div>
                  <Copy>
                    <p className="text-base font-normal text-p_black max-w-[55ch] mt-4 sm:mt-5">
                      Stones Technologies is a digital agency that helps
                      businesses of all sizes succeed in the digital age.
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
                  className="grid grid-cols-1 lg:grid-cols-3 gap-4"
                >
                  {images.map((img, idx) => (
                    <div key={idx} className="relative max-h-[26.5rem]">
                      {idx === images.length - 1 && (
                        <MissionBar
                          height={16}
                          className="absolute top-0 left-0 w-full"
                        />
                      )}

                      <motion.img
                        src={img}
                        alt={`About us image ${idx + 1}`}
                        className="w-full  h-[28rem] object-cover flex-shrink-0 scale-125"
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
        </section>
      </ContainerWidth>
      <Story />
      <Expertise />
      <Vision />
      <Team y4={y4} />
      <div>
        {screenWidth <= 770 ? (
          <div className="mt-12">
            <NewsLetter />
          </div>
        ) : (
          <ContainerWidth>
            <div className="-mt-20">
              <NewsLetter />
            </div>
          </ContainerWidth>
        )}
      </div>
      <Footer />
    </>
  );
};

export default AboutUs;
