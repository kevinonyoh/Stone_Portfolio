import React from "react";
import Button from "./Button";
import Copy from "./Copy";
import SvgBoxBlue2 from "./SvgBoxBlue2";
import HeroVerticalBar from "./HeroVerticalBar";
import HeroVerticalBarII from "./HeroVerticalBarII";
const HeroThree = ({ changeHero }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 pt-[9rem] md:pt-[8rem] gap-6">
      <div className="place-content-center mx-auto max-w-[90%] md:max-w-full">
        <SvgBoxBlue2 color="#24242a" />
        <div className="mt-2" />
        <Copy>
          <h1 className="text-white  text-[2rem] xs:text-[2.5rem] md:text-[2rem] lg:text-[3rem] xxl:text-[3.3rem] font-semibold leading-tight">
            Let's give your business
            <span className="text-green"> online</span> Presence
          </h1>
        </Copy>
        <Copy>
          <p className="text-[#878787]   mt-4 max-w-none md:max-w-[50ch]">
            Stones hq solve the world’s biggest problems with expertise.
          </p>
        </Copy>
        <div className="mt-10 ">
          <Button
            onClick={() =>
              document.getElementById("about_us")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
          >
            Learn More
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-center md:justify-end mx-auto mt-8 md:mt-0 max-w-[90%] md:max-w-none relative">
        <img
          src={"/assets/Images/hero3.svg"}
          alt=""
          loading="eager"
          fetchpriority="high"
          width="523"
          height="550"
          className="w-full h-full max-w-[523px] max-h-[550px]"
        />

        <div className="z-10 absolute -right-4 top-0">
          <HeroVerticalBar key={changeHero} />
        </div>
        <div className="z-10 absolute -left-4 bottom-0">
          <HeroVerticalBarII key={changeHero} />
        </div>
      </div>
    </div>
  );
};

export default HeroThree;
