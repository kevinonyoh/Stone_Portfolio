import React, { useEffect, useRef, useState } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import { useScroll, useTransform, motion } from "framer-motion";
import ReadMore from "../Components/ReadMore";
import Copy from "../Components/Copy";
import { Avatar } from "@mui/material";
import RecentPost from "../Components/RecentPost";
import AllPost from "../Components/AllPost";
import NewsLetter from "../Sections/NewsLetter";
import Footer from "../Sections/Footer";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";
import { Link } from "react-router-dom";
import { date, year } from "../data/blog";

const Blog = () => {
  const scrollRef = useRef(null);

  const { scrollYProgress } = useScroll(
    scrollRef.current
      ? { target: scrollRef, offset: ["start end", "end start"] }
      : {},
  );

  const y = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);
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
        <section className=" mt-[7rem] md:mt-[10rem]">
          {/* Text Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <SvgBoxBlue2 />
              <div className="mt-4" />
              <Reveal>
                <h1 className="text-sm text-black font-medium tracking-[.4rem]">
                  TRENDING
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                    AI-Powered Workflows: How Automation is Redefining Tech
                    Agencies in {year}
                  </h2>
                </Copy>
                <Copy>
                  <p className="text-base font-normal text-p_black max-w-[55ch] mt-4 sm:mt-5 ">
                    {/* In {year}, automation isn’t just about speed, it’s about
                    intelligence. From AI-driven project management to smart
                    customer support, tech agencies are leveraging automation to
                    work smarter, not harder. Discover how AI is cutting project
                    turnaround times by 40% and reshaping client experiences. */}
                    Artificial Intelligence has become the beating heart of
                    modern tech agencies. What started as simple automation,
                    scheduling posts, sending emails, generating reports, has
                    now evolved into intelligent systems that think, predict,
                    and optimize. In 2026, AI isn’t just assisting workflows; it
                    is reshaping how entire agencies operate.
                  </p>
                </Copy>
                <div className="mt-4" />
                <motion.div
                  initial="initial"
                  whileHover={"hovered"}
                  className="max-w-fit"
                >
                  <Link to={`/blogs/${13}`}>
                    <ReadMore swapColor="text-blue" />
                  </Link>
                </motion.div>
                <div className="mt-6">
                  <div className="overflow-hidden ">
                    <Reveal width="100%">
                      <div
                        ref={scrollRef}
                        className="relative h-full max-h-[24.4rem]  overflow-hidden"
                      >
                        <motion.img
                          src={"/assets/Images/aboutus2.webp"}
                          alt={`About us image`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full max-h-[24.4rem] object-cover flex-shrink-0 scale-125"
                          style={{ y }}
                        />
                        {/* <div className="absolute  -right-[9.2rem] -bottom-[2rem] h-full z-10 ">
                        <ContactUsBars lastBar={"#444CFC"} />
                      </div> */}
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
            <div className=" flex items-start justify-end">
              <div className="bg-[#D4FFE2] w-full max-w-[32rem] py-10 md:py-20 px-6 md:px-16 flex  flex-col ">
                <Copy>
                  <h2 className="text-black font-semibold text-2xl">
                    The Rise of African Tech Talent: Why Global Brands Are
                    Paying Attention
                  </h2>
                </Copy>
                <div className="flex items-center gap-2 ">
                  <Avatar src={"/assets/Images/engineer2.jpeg"} />{" "}
                  <div className="my-6">
                    <Copy>
                      <h5 className="text-xl text-p_black">Ayomide Odukoya</h5>
                    </Copy>
                    <Copy>
                      <h6 className="text-sm text-p_black"> {date} </h6>
                    </Copy>
                  </div>
                </div>
                <div className="my" />
                <Copy>
                  <h2 className="text-black font-semibold text-2xl">
                    From Idea to Launch: How Agile Development Speeds Up Product
                    Success.
                  </h2>
                </Copy>
                <div className="flex items-center gap-2 ">
                  <Avatar src={"/assets/Images/engineer2.jpeg"} />
                  <div className="my-6">
                    <Copy>
                      <h5 className="text-xl text-p_black">Ayomide Odukoya</h5>
                    </Copy>
                    <Copy>
                      <h6 className="text-sm text-p_black"> {date} </h6>
                    </Copy>
                  </div>
                </div>
                <Copy start="top 100%">
                  <h2 className="text-black font-semibold text-2xl">
                    Why Every Tech Brand Needs a Strong Visual Identity in 2025
                  </h2>
                </Copy>

                <div className="my" />
              </div>
            </div>
          </div>
        </section>
      </ContainerWidth>
      <RecentPost />
      <AllPost />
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

export default Blog;
