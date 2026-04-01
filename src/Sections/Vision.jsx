import React, { useRef } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import { useScroll, useTransform, motion } from "framer-motion";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import Copy from "../Components/Copy";

const Vision = () => {
  const scrollRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });

  const y4 = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);

  return (
    <>
      <ContainerWidth>
        <section className=" mt-10 md:mt-20">
          <div>
            <div>
              <SvgBoxBlue />
              <Reveal>
                <h1 className="text-sm text-black font-medium tracking-widest mt-4">
                  OUR VISION
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2 className=" leading-snug md:sm:leading-tight text-3xl sm:text-5xl font-bold text-black max-w-[25ch] ">
                    We want to get local identification in every corner of the
                    world in this era of global citizenship.
                  </h2>
                </Copy>
                <Copy>
                  <p className="text-base font-normal text-p_black max-w-[55ch] mt-4 sm:mt-5">
                    We believe that every business is unique, and we tailor our
                    services to meet the specific needs of each client. We work
                    with our clients to understand their goals, and we develop a
                    plan to help them achieve those goals.
                  </p>
                </Copy>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Reveal width="100%">
              <div ref={scrollRef} className="w-full h-full ">
                <motion.img
                  src={"/assets/Images/visionImageII.webp"}
                  loading="lazy"
                  decoding="async"
                  alt={`Vision image`}
                  className="w-full h-auto min-h-[20rem] object-cover flex-shrink-0 scale-125"
                  style={{ y: y4 }}
                />
              </div>
            </Reveal>
          </div>
        </section>
      </ContainerWidth>
    </>
  );
};

export default Vision;
