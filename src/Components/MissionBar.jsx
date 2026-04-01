import * as React from "react";
import { motion } from "framer-motion";

const MissionBar = ({props, height = 8}) => (
  <motion.svg
    width="100%"             
    height={height}
    viewBox="0 0 515 8"      
    preserveAspectRatio="none" 
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <motion.rect
      initial={{ width: 0 }}
      whileInView={{ width: 489.21 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.2, duration: 0.6 }}
      x={0}
      y={0}
      height={8}
      fill="#00FF54"
      style={{ originX: 0, transformBox: "fill-box" }}
    />

    <motion.rect
      initial={{ width: 0 }}
      whileInView={{ width: 354.584 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.4, duration: 0.6 }}
      x={0}
      y={0}
      height={8}
      fill="#D4FFE2"
      style={{ originX: 0, transformBox: "fill-box" }}
    />

    <motion.rect
      initial={{ width: 0 }}
      whileInView={{ width: 132.915 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.6, duration: 0.6 }}
      x={0}
      y={0}
      height={8}
      fill="#074BEE"
      style={{ originX: 0, transformBox: "fill-box" }}
    />
  </motion.svg>
);

export default MissionBar;
