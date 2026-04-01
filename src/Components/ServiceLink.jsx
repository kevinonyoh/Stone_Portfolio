import React from "react";
import { motion } from "framer-motion";
// import arrowBlack from "../assets/Images/icon3.svg";
import Copy from "./Copy";

const ServiceLink = ({ swapColor = "text-white", text = "Read More" }) => {
  return (
    <motion.div
      className="relative  h-10 overflow-hidden cursor-pointer flex items-center justify-center"
      variants={{}}
    >
      <motion.div
        variants={{
          initial: { y: "0%" },
          hovered: { y: "-100%" },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="absolute inset-0 flex items-center justify-start gap-2 w-fit"
      >
        {/* <Copy> */}
          <span className="font-semibold text-[#232536] text-2xl">{text}</span>
        {/* </Copy> */}
        {/* <motion.img
          src={arrowBlack}
          alt="arrow icon"
          variants={{
            initial: { x: "0%" },
            hovered: { x: "-150%" },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
        /> */}
      </motion.div>

      <motion.div
        variants={{
          initial: { y: "100%" },
          hovered: { y: "0%" },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="absolute inset-0 flex items-center justify-start gap-2"
      >
        <span className={`font-semibold text-2xl ${swapColor}`}>{text}</span>
        <motion.img
          src={"/assets/Images/icon3.svg"}
          alt="arrow icon"
          className={` ${
            swapColor === "text-white" ? "brightness-0 invert" : ""
          } `}
          variants={{
            initial: { x: "150%" },
            hovered: { x: "0%" },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default ServiceLink;
