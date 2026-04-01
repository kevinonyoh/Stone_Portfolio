import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import Copy from "../Components/Copy";

const Expertise = () => {
  return (
    <div className="bg-light_blue py-10 md:py-[6rem]">
      <ContainerWidth>
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <Reveal>
                <h1 className="text-sm text-black font-medium uppercase tracking-widest">
                  OUR EXPRTISE
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2
                    className="text-3xl sm:text-5xl font-bold text-black  leading-tight
                   sm:leading-tight "
                  >
                    Achieving local recognition in a Global Era.
                  </h2>
                </Copy>
              </div>
              <Copy>
                <p className="text-base font-normal text-p_black  mt-5">
                  We are a full-service technology firm specializing in web app
                  and digital solutions. Our core services include Web
                  development, Mobile App development, Desktop App development,
                  UI/UX, Graphic design, Enterprise software development, IT
                  Consulting, QA Testing, Technology Academy and POS
                  Development.
                </p>
              </Copy>
              <Copy>
                <p className="text-base font-normal text-p_black  mt-5">
                  Our main focus is on delivering highest-quality digital
                  products and fostering a client-first approach. This
                  commitment to achieving the highest rate of customer
                  satisfaction and ensuring repeatability makes us a pioneering
                  partner in the technology field.
                </p>
              </Copy>
            </div>
            <div className=" w-full  flex justify-end">
              <div className=" flex items-end  justify-end mx-auo lg:mx-0 max-w-full lg:max-w-[32rem]">
                <Reveal>
                  <MissionBoard />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </ContainerWidth>
    </div>
  );
};

export default Expertise;
