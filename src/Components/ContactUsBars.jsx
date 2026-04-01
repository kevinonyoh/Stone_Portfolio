import * as React from "react";
import { motion } from "framer-motion";

const ContactUsBars = ({props, lastBar = "#FFA155"}) => (
  <motion.svg
      width={300} 
    height={333}
    viewBox="0 0 333 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
        style={{ transform: "rotate(-90deg)" }} 
  >
    <motion.rect
      initial={{ width: 0 }}
      animate={{ width: 333 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.2, duration: 0.6 }}
      height={24}
      fill={lastBar}
    />
    <motion.rect
      initial={{ width: 0 }}
      animate={{ width: 270 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.4, duration: 0.6 }}
      y={0}
      height={24}
      fill="#00FF54"
    />
    <motion.rect
      initial={{ width: 0 }}
      animate={{ width: 195 }}
      viewport={{ amount: 0.3, once: true }}
      transition={{ ease: "easeInOut", delay: 0.6, duration: 0.6 }}
      y={0}
      height={24}
      fill="#D4FFE2"
    />
  </motion.svg>
);

export default ContactUsBars;
