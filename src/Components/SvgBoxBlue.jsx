import * as React from "react";
import { motion } from "framer-motion";

const SvgBoxBlue = ({ props, color = "#444CFC" }) => {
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
        whileInView={{ width: 16 }}
        viewport={{ amount: 0.3, once: true }}
        transition={{ ease: "easeInOut", delay: 0.5, duration: 0.6 }}
        height={16}
        fill={color}
      />
    </motion.svg>
  );
};

export default SvgBoxBlue;

export const ContactRect = (props) => {
  return (
    <motion.svg
      width={50}
      height={14}
      viewBox="0 0 50 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <motion.rect
        x={13}
        y={0}
        width={0}
        height={14}
        fill="#074BEE"
        initial={{ width: 0 }}
        whileInView={{ width: 37 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ ease: "easeInOut", delay: 0.5, duration: 0.6 }}
      />

      <motion.rect
        x={0}
        y={0}
        width={0}
        height={14}
        fill="#D4FFE2"
        initial={{ width: 13 }}
        whileInView={{ width: 13 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ ease: "easeInOut", delay: 0.8, duration: 0.6 }}
      />
    </motion.svg>
  );
};
