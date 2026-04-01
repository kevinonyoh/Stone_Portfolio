import React, { useRef } from "react";
import { motion, useScroll, useTransform, stagger } from "framer-motion";

const VibeEffect = ({ children, text = "GET IN TOUCH" }) => {
  const arr = Array.from({ length: 5 }).map((_, i) => i);
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Create staggered transformations for each bar
  const getBarTransforms = (index, total) => {
    const delay = index * 0.1; // Stagger delay
    
    // Scale transformation - bars scale up as they come into view
    const scaleX = useTransform(
      scrollYProgress,
      [0, 0.2 + delay, 0.4 + delay, 1],
      [0, 1, 1, 0]
    );

    // Opacity transformation
    const opacity = useTransform(
      scrollYProgress,
      [0, 0.1 + delay, 0.3 + delay, 0.8 + delay, 1],
      [0, 1, 1, 0.5, 0]
    );

    // Y position transformation for subtle movement
    const y = useTransform(
      scrollYProgress,
      [0, 0.5 + delay, 1],
      [20, 0, -20]
    );

    return { scaleX, opacity, y };
  };

  return (
    <div ref={ref} className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background bars with staggered animation */}
      <div className="absolute inset-0 flex flex-col justify-center space-y-2 md:space-y-4">
        {arr.map((i) => {
          const { scaleX, opacity, y } = getBarTransforms(i, arr.length);
          return (
            <motion.div
              key={i}
              className="h-8 md:h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-lg"
              style={{
                scaleX,
                opacity,
                y,
                transformOrigin: "center",
              }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: i * 0.1,
              }}
            />
          );
        })}
      </div>

      {/* Text content */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {children || (
          <h1 className="text-4xl md:text-6xl font-bold text-white bg-black bg-opacity-50 px-8 py-4 rounded-lg">
            {text}
          </h1>
        )}
      </motion.div>

      {/* Optional: Repeating text in background like your image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="text-white text-opacity-10 font-bold text-6xl md:text-9xl whitespace-nowrap"
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundImage: `linear-gradient(90deg, ${Array(10).fill(text).join('    ')})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {Array(10).fill(text).join('    ')}
        </motion.div>
      </div>
    </div>
  );
};

export default VibeEffect;