import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import Button from "../Components/Button";
import ButtonShapes from "../Components/ButtonShapes";
import ServiceCards from "../Components/ServiceCards";
import CultureCards from "../Components/CultureCards";
import Copy from "../Components/Copy";

const Culture = () => {
  return (
    <div className="bg-[#FAFAFC] mt-20 py-[6rem] px-0 sm:px-6 md:px-20">
      <ContainerWidth>
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-10">
            <div>
              <Reveal>
                <h1 className="text-sm text-black font-medium uppercase tracking-[.4rem]">
                  OUR WORK & CULTURE
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2 className=" text-3xl sm:text-5xl font-bold text-black max--[25ch]  sm:leading-tight">
                    Come and join a team of highly skilled professionals.
                  </h2>
                </Copy>
                <div className=" mt-4 " />
                <Copy>
                  <p className="text-base font-normal text-p_black max-w-[55ch] mt-5">
                   Be part of a collaborative culture where your ideas shape real-world solutions. We value innovation, ownership, and deep technical expertise. Come contribute your skills to a team that's pioneering digital transformation for businesses worldwide.
                  </p>
                </Copy>
              </div>
            </div>
          </div>
          <CultureCards />
        </section>
      </ContainerWidth>
    </div>
  );
};

export default Culture;
