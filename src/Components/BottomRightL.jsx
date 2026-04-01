import { motion } from "framer-motion";
const BottomRightL = ({ variants }) => (
  <motion.svg
    width={30}
    height={30}
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <motion.path
      d="M5 5 H25 M5 5 V25"
      fill="none"
      stroke="#fff"
      strokeWidth={2}
      strokeLinecap="round"
      variants={variants}
      transition={{ duration: 0.5, ease: "easeOut" }}
    />
  </motion.svg>
);

export default BottomRightL;
