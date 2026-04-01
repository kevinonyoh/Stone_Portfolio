import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";

import Stats from "../Components/Stats";
import ReadMore from "../Components/ReadMore";
import AboutUsCarousel from "../Components/AboutUsCarousel";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import StoryMarquee from "../Components/StoryMarquee";
import Copy from "../Components/Copy";

const Story = () => {
  return (
    <ContainerWidth>
      <section className=" mt-10 md:mt-20 pb-10 md:pb-20 ">
        <SvgBoxBlue />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="mt-4">
            <Reveal>
              <h1 className="text-sm text-black font-medium tracking-widest ">
                OUR STORY 👇
              </h1>
            </Reveal>
            <div>
              <Copy>
                <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                  From Startups to Titans of Industry
                </h2>
              </Copy>
            </div>
            <div>
              <Copy>
                <p className="text-base font-normal text-p_black max-w-[55ch] mt-4 sm:mt-5">
                  We have been in business since 2022 and we have helped
                  hundreds of businesses grow their online presence and achieve
                  their goals.
                </p>
              </Copy>
            </div>
            <div>
              <Copy>
                <p className="text-base font-normal text-p_black max-w-[55ch] ">
                  We offer a wide range of services, including Website Design
                  and Development, Mobile App Development, Product Design,
                  Graphic Design/Branding, Enterprise Software Development & IT
                  Consulting, Quality Assurance (QA) Testing, POS
                  (Point-of-Sale) Development, Technology Academy & Training,
                  Systems Maintenance & Support .
                </p>
              </Copy>
            </div>
          </div>
          <div>
            <div className="bg-[#D4FFE2] shadow-sm w-full h-full flex items-center justify-center p-4">
              <div className="max-w-[20rem] mx-auto w-full">
                <Stats grid="grid-cols-2 w-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-hide -mt-10 md:mt-10">
          <div className="min-w-max scrollbar-hide">
            <StoryMarquee />
          </div>
        </div>
      </section>
    </ContainerWidth>
  );
};

export default Story;
