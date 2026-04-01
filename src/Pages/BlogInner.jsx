import React, { useEffect, useRef, useState } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
// import visionImage from "../assets/Images/visionImage.png";
import Stats from "../Components/Stats";
import { useScroll, useTransform, motion } from "framer-motion";
import Copy from "../Components/Copy";
import { useParams } from "react-router-dom";
import { blogs } from "../data/blog";
import { Avatar } from "@mui/material";
import NewsLetterBar from "../Components/NewsLetterBar";
import NewsLetter from "../Sections/NewsLetter";
import Footer from "../Sections/Footer";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";

const BlogInner = () => {
  const scrollRef = useRef(null);
  const { blogId } = useParams();
  const activeBlog = blogs.find((b) => String(b.id) === blogId);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });

  const y4 = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);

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
        <section className="mt-[7rem] md:mt-[10rem]">
          <div>
            <div>
              <SvgBoxBlue2 />
              <div>
                <Copy>
                  <h2 className="sm:leading-tight text-3xl sm:text-5xl font-bold text-black max-w-[25ch] mt-2">
                    {activeBlog.title}
                  </h2>
                </Copy>
                <Copy>
                  <p className="text-base font-normal text-p_black  mt-0 sm:mt-5">
                    {activeBlog.desc}
                  </p>
                </Copy>
                <div className="mt-8" />
                <Reveal width="100%">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <div className="flex items-center flex-row gap-4">
                      <Avatar src={activeBlog.profile} />
                      <h5 className="text-xl text-p_black inline">
                        {activeBlog.name}
                      </h5>
                    </div>
                    <span className="text-p_black hidden md:inline-block ">
                      |
                    </span>
                    <h6 className="text-sm text-p_black">
                      {" "}
                      Posted on {activeBlog.date}
                    </h6>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="mt-12" ref={scrollRef}>
            <Reveal width="100%">
              <div className="overflow-hidden">
                <div className="w-full h-full relative overflow-hidden  ">
                  <motion.img
                    src={"/assets/Images/visionImageII.webp"}
                    alt={`Vision image`}
                    className="w-full h-auto min-h-[20rem] object-cover flex-shrink-0 scale-125 overflow-hidden"
                    style={{ y: y4 }}
                  />
                  <div className="absolute right-0 -bottom-[9.6rem] rotate-90">
                    <NewsLetterBar lastBoxColor="#074BEE" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <section>
          <div className=" pb-20 mt-6 md:mt-12 relative">
            <div className=" px-4 md:px-8  w-full max-w-full md:max-w-[85%] mx-auto">
              <Copy>
                <h1 className="text-3xl sm:text-4xl font-bold text-black sm:leading-tight text-left">
                  TRANSFORM YOUR IDEA INTO REALITY WITH STONES — THE DIGITAL
                  AGENCY BUILT FOR RESULTS
                </h1>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  If you have an idea, Stones can build it faster, smarter, and
                  better than you imagined. In a digital world where every
                  second counts, you don’t need slow processes, excuses, or
                  endless trial and error. You need execution. You need
                  precision. You need a team that knows how to take a concept
                  and turn it into a product users trust.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  At Stones Technologies, we don’t just “design apps” or “create websites.”
We engineer digital experiences that pull users in, keep them engaged, and drive real business growth.
Whether you’re building a fintech platform, launching a startup, upgrading your brand identity, or scaling your digital presence, we bring the technical firepower, design excellence, and execution discipline that modern brands require.
No fluff.
No delays.
Just results.
We combine world-class engineering, smart automation, clean product design, and bold brand strategy to bring your idea from concept → prototype → launch → market dominance.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
               Why Brands Choose Stones (and Why You Should Too)
We move at startup speed
We deliver agency-level quality
We build products that scale, not projects that break
We understand African markets AND global standards
We focus on impact, not noise
When you partner with Stones, you’re not hiring a team, you're unlocking a digital engine built to execute fast and outperform your competitors.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                Your idea deserves more than “just a developer.”
It deserves a powerhouse team that thinks strategically, designs beautifully, and builds with precision. So if you're ready to stop talking and start building…
If you're ready to turn that idea in your notes app into a product people will actually use…
If you're ready to make a statement in your industry…
Build with Stones, the digital agency redefining execution across Africa and beyond.
                </p>
              </Copy>
             
            </div>
          </div>
        </section>
      </ContainerWidth>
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

export default BlogInner;
