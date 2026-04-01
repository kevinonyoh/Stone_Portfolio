import React from "react";
import LaunchIcon from "@mui/icons-material/Launch";

const WebsiteLink = ({
  swapColor = "text-white",
  text = "Read More",
  textStyle = "",
}) => {
  return (
    <motion.div
      className="relative  h-10 overflow-hidden cursor-pointer flex items-center justify-center w-full"
      variants={{}}
    >
      <motion.div
        variants={{
          initial: { y: "0%" },
          hovered: { y: "-100%" },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="absolute inset-0 flex items-center justify-start gap-2"
      >
        <span
          className={` flex items-center justify-center  w-full font-normal text-sm text-[#fff]  ${textStyle}`}
        >
          {text}
        </span>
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
        className="absolute inset-0 flex items-center justify-start gap-2 "
      >
        <span
          className={`font-normal text-sm text-[#fff] flex items-center justify-between ${swapColor}`}
        >
          {text}
        </span>
        {/* <div className="-rotate-45">
          <motion.img
            src={arrowBlack}
            alt="arrow icon"
            className={`w-4 ${
              swapColor === "text-white" ? "brightness-0 invert" : ""
            } `}
            variants={{
              initial: { x: "150%" },
              hovered: { x: "0%" },
            }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
          />
        </div> */}
        <motion.div
          variants={{
            initial: { x: "150%" },
            hovered: { x: "0%" },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
        >
          <LaunchIcon fontSize="5" style={{color: "white"}} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default WebsiteLink;
