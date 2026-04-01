import * as React from "react";
import { motion } from "framer-motion";

const useIsSmallScreen = () => {
  const [isSmall, setIsSmall] = React.useState(false);

  React.useEffect(() => {
    const check = () => setIsSmall(window.innerWidth >= 640); 
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isSmall;
};

const StatsBar = (props) => {
  const isSmall = useIsSmallScreen();

  const widths = isSmall
    ? { green: 72, blue: 61.6, light: 44.6 } 
    : { green: 120, blue: 100, light: 80 }; 

  return (
    <motion.svg
      className="h-[6px]"
      width={widths.green}
      height={6}
      viewBox={`0 0 ${widths.green} 6`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Green bar */}
      <motion.rect
        initial={{ width: 0 }}
        whileInView={{ width: widths.green }}
        viewport={{ amount: 0.3, once: true }}
        transition={{ ease: "easeInOut", delay: 0.2, duration: 0.6 }}
        y={0}
        height={6}
        fill="#00FF54"
        style={{ originX: 0, transformBox: "fill-box" }}
      />
      {/* Blue bar */}
      <motion.rect
        initial={{ width: 0 }}
        whileInView={{ width: widths.blue }}
        viewport={{ amount: 0.3, once: true }}
        transition={{ ease: "easeInOut", delay: 0.4, duration: 0.6 }}
        y={0}
        height={6}
        fill="#074BEE"
        style={{ originX: 0, transformBox: "fill-box" }}
      />
    
      <motion.rect
        initial={{ width: 0 }}
        whileInView={{ width: widths.light }}
        viewport={{ amount: 0.3, once: true }}
        transition={{ ease: "easeInOut", delay: 0.6, duration: 0.6 }}
        y={0}
        height={6}
        fill="#80FFAA"
        style={{ originX: 0, transformBox: "fill-box" }}
      />
    </motion.svg>
  );
};

export default StatsBar;
