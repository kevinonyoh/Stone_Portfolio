import React from "react";
import { motion } from "framer-motion";

const InnerTextAnimation = ({ children }) => {
  return (
    <div className="relative inline-block">
      <span className="relative z-10 text-white">{children}</span>

      <motion.span
        className="absolute inset-0 text-transparent bg-green z-10 bg-clip-text"
        style={{
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
        variants={{
          hidden: { 
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' 
          },
          visible: { 
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
          }
        }}
        initial="hidden"
        animate="visible"
        transition={{ 
          duration: 1.8, 
          ease: "easeInOut",
          delay: 0.2
        }}
        aria-hidden="true"
      >
        {children}
      </motion.span>
    </div>
  );
};

export default InnerTextAnimation;