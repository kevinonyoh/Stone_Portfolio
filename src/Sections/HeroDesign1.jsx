import React from "react";
import Reveal from "../Components/Reveal";

const HeroDesign1 = () => {
  return (
    <>
      <div>
        <Reveal>
          <h1 className="text-2xl md:text-4xl font-semibold">Visaro</h1>
        </Reveal>
        <div className="space-y-5 w-full">
          <Reveal width="100%">
            <p className="text-[#232536] font-normal w-full mt-5">
              We have been in business since 2018 and we have helped hundreds of
              businesses grow their online presence and achieve their goals. We
              offer a wide range of services, including website design and
              development, mobile app development, Product design, Graphic
              design/Branding .
            </p>
          </Reveal>
        </div>
      </div>
      <Reveal>
        <h1 className="text-2xl md:text-4xl font-semibold">
          Details In Design
        </h1>
      </Reveal>

      <div>
        <img
          src={"/assets/Images/visaro_landing.png"}
          alt=""
          loading="eager"
          fetchpriority="high"
          width="523"
          height="550"
          className="w-full h-full max-w-[523px] max-h-[550px]"
        />
      </div>
    </>
  );
};

export default HeroDesign1;
