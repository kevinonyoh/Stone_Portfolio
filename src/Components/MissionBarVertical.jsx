import * as React from "react";
import { motion } from "framer-motion";

const MissionBarVertical = ({ props, width = 18, height = 424 }) => (
  <motion.svg
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <motion.rect
      initial={{ height: 0 }}
      whileInView={{ height: height }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.2, duration: 0.6 }}
      x={0}
      y={0}
      width={width}
      fill="#00FF54"
      style={{ originY: 1, transformBox: "fill-box" }}
    />

    <motion.rect
      initial={{ height: 0 }}
      whileInView={{ height: height * 0.7 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.4, duration: 0.6 }}
      x={0}
      y={0}
      width={width}
      fill="#D4FFE2"
      style={{ originY: 1, transformBox: "fill-box" }}
    />

    <motion.rect
      initial={{ height: 0 }}
      whileInView={{ height: height * 0.3 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.6, duration: 0.6 }}
      x={0}
      y={0}
      width={width}
      fill="#074BEE"
      style={{ originY: 1, transformBox: "fill-box" }}
    />
  </motion.svg>
);

export default MissionBarVertical;
