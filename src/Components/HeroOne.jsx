import React from "react";
import Button from "./Button";
import Copy from "./Copy";
import SvgBoxBlue from "./SvgBoxBlue";
import SvgBoxBlue2 from "./SvgBoxBlue2";
import HeroVerticalBar from "../Components/HeroVerticalBar";
import HeroVerticalBarII from "../Components/HeroVerticalBarII";
const HeroOne = ({ changeHero }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 pt-[9rem] md:pt-[8rem] gap-6">
      <div className="place-content-center mx-auto max-w-[90%] md:max-w-full">
        <SvgBoxBlue2 color="#24242a" />
        <div className="mt-2" />
        <Copy>
          <h1 className="text-white  text-[2rem] xs:text-[2.5rem] md:text-[2rem] lg:text-[3rem] xxl:text-[3.6rem] font-semibold leading-tight">
            The Idea Is Yours, <br /> The{" "}
            <span className="text-green">Creativity</span> Is Ours
          </h1>
        </Copy>
        <Copy>
          <p className="text-[#878787]   mt-4 max-w-none md:max-w-[50ch]">
            We help global brands with digital products on web, mobile and
            connected platforms.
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
          src={"/assets/Images/hero1.webp"}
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

export default HeroOne;
