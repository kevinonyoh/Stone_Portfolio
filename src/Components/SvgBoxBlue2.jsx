import * as React from "react";
import { motion } from "framer-motion";

const SvgBoxBlue2 = ({ props, color = "#444CFC" }) => {
  return (
    <motion.svg
      key={location.pathname}
      width={215}
      height={16}
      viewBox="0 0 215 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <motion.rect
        key={location.pathname}
        initial={{ width: 215 }}
        animate={{ width: 16 }}
        viewport={{ amount: 0.3, once: true }}
        transition={{ ease: "easeInOut", delay: 0.5, duration: 0.6 }}
        height={16}
        fill={color}
      />
    </motion.svg>
  );
};

export default SvgBoxBlue2
