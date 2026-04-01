// SectionRevealOnScroll.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const DEFAULT_PANELS = 6;
const DEFAULT_STAGGER = 0.06; // seconds between panel starts
const DEFAULT_DURATION = 0.6; // each panel animation duration (s)
const DEFAULT_HOLD = 0.12; // hold time after entrance before exiting (s)

/**
 * SectionRevealOnScroll
 * - children: content of the section (will be revealed)
 * - panels: number of horizontal strips (default 6)
 * - className: container custom classes
 */
export default function SectionRevealOnScroll({
  children,
  panels = DEFAULT_PANELS,
  className = "",
}) {
  const ref = useRef(null);
  // toggles when the section is in view
  const inView = useInView(ref, { amount: 0.45, once: false });

  // local flag that mounts the overlay to play the sequence.
  const [playOverlay, setPlayOverlay] = useState(false);

  // compute timings
  const stagger = DEFAULT_STAGGER;
  const duration = DEFAULT_DURATION;
  const entranceTotal = duration + stagger * (panels - 1);
  const totalPlayTimeMs = Math.round((entranceTotal + DEFAULT_HOLD) * 1000);

  // when inView toggles (enter or leave), play the overlay sequence once
  useEffect(() => {
    // trigger overlay play whenever inView changes
    setPlayOverlay(true);
    const t = setTimeout(() => {
      // start unmount sequence (AnimatePresence will run exit animations)
      setPlayOverlay(false);
    }, totalPlayTimeMs);
    return () => clearTimeout(t);
  }, [inView, panels, totalPlayTimeMs]);

  // variants
  const containerVariants = {
    animate: { transition: { staggerChildren: stagger } },
    exit: { transition: { staggerChildren: stagger, staggerDirection: -1 } },
  };

  const panelVariants = {
    initial: { x: "100%" }, // start off-screen right
    animate: {
      x: "0%",
      transition: { duration, ease: "easeInOut" },
    },
    exit: {
      x: "-100%", // exit to left
      transition: { duration, ease: "easeInOut" },
    },
  };

  // height for each horizontal strip
  const panelStyle = (idx) => ({
    height: `${100 / panels}%`,
  });

  return (
    <section ref={ref} className={`relative w-full overflow-hidden ${className}`}>
      {/* children/content sits underneath the overlay */}
      <div className="relative z-10">{children}</div>

      {/* overlay panels - mount/unmount to play entrance -> exit */}
      <AnimatePresence>
        {playOverlay && (
          <motion.div
            className="absolute inset-0 z-40 pointer-events-none flex flex-col"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {Array.from({ length: panels }).map((_, i) => (
              <motion.div
                key={i}
                className="w-full bg-black will-change-transform"
                style={panelStyle(i)}
                variants={panelVariants}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
