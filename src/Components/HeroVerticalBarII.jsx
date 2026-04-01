import * as React from "react";
import { motion } from "framer-motion";

const HeroVerticalBarII = (props) => (
  <motion.svg
    width={16}
    height={103}
    viewBox="0 0 16 103"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <motion.rect
      x={0}
      y={0}
      width={16}
      fill="#444CFC"
      initial={{ height: 0 }}
      whileInView={{ height: 103 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.2, duration: 0.6 }}
      style={{ originY: 1, transformBox: "fill-box" }}
    />

    <motion.rect
      x={0}
      y={0}
      width={16}
      fill="#FFA155"
      initial={{ height: 0 }}
      whileInView={{ height: 103 * 0.7 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.4, duration: 0.6 }}
      style={{ originY: 1, transformBox: "fill-box" }}
    />

    <motion.rect
      x={0}
      y={0}
      width={16}
      fill="#FFD3AF"
      initial={{ height: 0 }}
      whileInView={{ height: 103 * 0.3 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.6, duration: 0.6 }}
      style={{ originY: 1, transformBox: "fill-box" }}
    />
  </motion.svg>
);

export default HeroVerticalBarII;