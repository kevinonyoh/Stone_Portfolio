import React from "react";
// import arrowBlack from "../assets/Images/icon3.svg";
import { motion } from "framer-motion";
import ContainerWidth from "./ContainerWidth";
import CareersCards from "./CareersCards";

const Positions = () => {
  const handleScroll = () => {
    const section = document.getElementById("positions");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="-mt-12">
      <div className="flex items-center flex-col gap-2 justify-center">
        <p
          className="font-semibold text-center cursor-pointer"
          onClick={handleScroll}
        >
          See Our open positions
        </p>
        <div className="rotate-90">
          <motion.img
            src={"/assets/Images/icon3.svg"}
            alt="arrow bottom"
            animate={{
              x: [0, 10, 0],
            }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>
      </div>

      <div
        id="positions"
        className="bg-[#ECF8F9] py-10 md:py-20 px-0 sm:px-6 md:px-20 mt-20 mb-12"
      >
        <ContainerWidth>
          <CareersCards />
        </ContainerWidth>
      </div>
    </div>
  );
};

export default Positions;
