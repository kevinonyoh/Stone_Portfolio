import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import InnerTextAnimation from "../Components/InnerTextAnimation";
import Logo from "./Logo";

const NUM_BLOCKS = 20;

const blockVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, originX: 0 },
  exit: { scaleX: 0, originX: 1 },
};

const PageTransition = ({ children, url }) => {
  const [transitioning, setTransitioning] = useState(false);
  const navigate = useNavigate();

  const handleRouteChange = () => {
    setTransitioning(true);
    setTimeout(() => {
      navigate(url);
      setTransitioning(false);
    }, 2500);
  };
  const logoOverlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: {
      opacity: 0,
      transition: {
        // duration: 0
      },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {transitioning && (
          <motion.div
            className="transition-overlay"
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Blocks */}
            {[...Array(NUM_BLOCKS)].map((_, i) => (
              <motion.div
                key={i}
                className="block"
                variants={blockVariants}
                transition={{
                  duration: 0.4,
                  delay: i * 0.02,
                  ease: "easeOut",
                }}
              />
            ))}

            <motion.div
              variants={logoOverlayVariants}
              className="logo-overlay "
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.25, ease: "easeOut", delay: 0.5 }}
            >
              <div className="logo-container">
                <Logo />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div onClick={handleRouteChange} style={{ cursor: "pointer" }}>
        {children}
      </div>
    </>
  );
};

export default PageTransition;


