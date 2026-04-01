import React from "react";
import { animate, motion, useAnimation, useInView } from "framer-motion";
import { useLocation } from "react-router-dom";

const Reveal = ({
  children,
  width = "fit-content",
  delayReveal = 0.5,
  delay = 0.25,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();
  const slideControls = useAnimation();

  React.useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
      slideControls.start("visible");
    }
  }, [isInView, mainControls, slideControls]);


  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className="relative overflow-hidden inline-block  pb-2"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{
          duration: 0.5,
          delay: delayReveal,
        }}
      >
        {children}
      </motion.div>

      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={slideControls}
        transition={{ duration: 0.5, ease: "easeIn", delay }}
        className="absolute  bg-green z-40"
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          width: "100%",
          height: "100%",
        }}
      
      />
    </motion.div>
  );
};

export default Reveal;


/*import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/Images/headerImageOne.svg";

const MaskedImageReveal = () => {
  return (
    <div className="relative w-full max-w-[30rem] max-h-[39rem] mx-auto overflow-hidden rounded-xl">
      <img
        src={image1}
        alt="Revealed content"
        className="w-full  h-auto object-cover"
      />

      <motion.div
        className="absolute inset-0  z-10 "
        initial={{ x: "0%" }} 
        animate={{ x: "-100%" }} 
        transition={{
          duration: 2,
          ease: [0.16, 1, 0.3, 1], 
          delay: 0.3,
        }}
        style={{
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
        }}
         aria-hidden="true"
      />
    </div>
  );
};

export default MaskedImageReveal;
 */