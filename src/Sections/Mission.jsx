import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import Copy from "../Components/Copy";

const Mission = () => {
  return (
    <div className="bg-light_blue py-10 md:py-[6rem] mt-10 md:mt-20">
      <ContainerWidth>
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <Reveal>
                <h1 className="text-sm text-black font-medium uppercase tracking-widest">
                  OUR MISSION
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2 className="text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                    Transforming Visions into Digital Trimphs and Crafting Future
                    Success Stories.
                  </h2>
                </Copy>
              </div>
              <Copy>
                <p className="text-base font-normal text-p_black max-w-[55ch] mt-5">
                  We specialize in Website Design
                  and Development, Mobile App Development, Product Design,
                  Graphic Design/Branding, Enterprise Software Development & IT
                  Consulting, Quality Assurance (QA) Testing, POS
                  (Point-of-Sale) Development, Technology Academy & Training,
                  Systems Maintenance & Support.
                </p>
              </Copy>
            </div>
            <div className=" w-full  flex justify-end">
              <div className=" flex items-end  justify-end mx-auo lg:mx-0 max-w-full lg:max-w-[32rem]">
                {/* <Reveal> */}
                <div className="w-full">
                  <MissionBoard />
                </div>
                {/* </Reveal> */}
              </div>
            </div>
          </div>
        </section>
      </ContainerWidth>
    </div>
  );
};

export default Mission;
