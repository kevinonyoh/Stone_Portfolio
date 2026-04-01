import * as React from "react";
import { motion } from "framer-motion";

const ButtonShapes = ({ id, isAnimating, ...props }) => {
  // Use the existing colors from the shapes for the glitch effect
  const shapeColors = ["#666DFF", "#00FF54", "#81FFAA"];
  
  const createPathVariants = (delay, originalColor) => ({
    rest: {
      fill: originalColor,
      scale: 1,
      x: 0,
      y: 0,
    },
    animate: {
      fill: [
        originalColor,
        shapeColors[(shapeColors.indexOf(originalColor) + 1) % shapeColors.length],
        shapeColors[(shapeColors.indexOf(originalColor) + 2) % shapeColors.length],
        originalColor
      ],
      scale: [1, 1.1, 0.9, 1],
      x: [0, 1, -1, 0],
      y: [0, -1, 1, 0],
      transition: {
        duration: 0.4,
        delay: delay * 0.1,
        times: [0, 0.3, 0.6, 1],
      }
    }
  });

  return (
    <motion.svg
      className="absolute top-0 left-0"
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial="rest"
      animate={isAnimating ? "animate" : "rest"}
      {...props}
    >
      <motion.path
        d="M0 11.4074V0H28V11.4074H0Z"
        variants={createPathVariants(0, "#666DFF")}
      />
      <motion.path
        d="M0 27.9999V19.7036H7.72414V27.9999H0Z"
        variants={createPathVariants(1, "#666DFF")}
      />
      <motion.path
        d="M0 19.7037V0H18.3448V19.7037H0Z"
        variants={createPathVariants(2, "#00FF54")}
      />
      <motion.path
        d="M7.72461 11.4074V0H18.3453V11.4074H7.72461Z"
        variants={createPathVariants(3, "#81FFAA")}
      />
    </motion.svg>
  );
};

export default ButtonShapes;