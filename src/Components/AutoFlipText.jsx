import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DURATION = 0.28;
const STAGGER = 0.03;

const parentVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: STAGGER,
      delayChildren: 0,
    },
  },
  exit: {
    transition: {
      staggerChildren: STAGGER,
      staggerDirection: -1,
    },
  },
};

const topCharVariant = {
  initial: { y: 0 },
  animate: { y: "-100%" },
  exit: { y: "-100%" },
};

const bottomCharVariant = {
  initial: { y: "100%" },
  animate: { y: 0 },
  exit: { y: "-100%" },
};

const FlipText = ({ text }) => {
  return (
    <motion.div
      key={text}
      variants={parentVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{
        position: 'relative',
        display: 'inline-block',
        overflow: 'hidden',
        lineHeight: 1,
        height: '1.15em', // Fixed height to prevent layout shifts
        fontFamily: 'monospace', // Ensures consistent character widths
      }}
    >
      {/* Top layer: slides up (out) */}
      <div aria-hidden style={{ whiteSpace: 'nowrap' }}>
        {text.split("").map((ch, i) => (
          <motion.span
            key={`top-${i}-${ch}`}
            style={{
              display: 'inline-block',
              verticalAlign: 'top', // Ensures proper vertical alignment
            }}
            variants={topCharVariant}
            transition={{ duration: DURATION, ease: "easeInOut" }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      {/* Bottom layer: slides in from below */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}>
        {text.split("").map((ch, i) => (
          <motion.span
            key={`bot-${i}-${ch}`}
            style={{
              display: 'inline-block',
              verticalAlign: 'top', // Ensures proper vertical alignment
            }}
            variants={bottomCharVariant}
            transition={{ duration: DURATION, ease: "easeInOut" }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

const AutoFlipText = ({ 
  texts = ["Twitter", "Linkedin", "Facebook", "Instagram"], 
  interval = 10000, 
  className = "" 
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((p) => (p + 1) % texts.length);
    }, interval);
    return () => clearInterval(id);
  }, [texts.length, interval]);

  return (
    <div style={{
      display: 'grid',
      placeContent: 'center',
      padding: '2rem',
      backgroundColor: '#f0f9ff',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'system-ui, sans-serif',
    }} className={className}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: '#333' }}>
        Auto-Flipping Text
      </h2>
      <div style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: '#2563eb',
        textAlign: 'center',
        minHeight: '60px', // Fixed height container
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <AnimatePresence mode="wait">
          <FlipText key={texts[index]} text={texts[index]} />
        </AnimatePresence>
      </div>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '1rem',
        gap: '0.5rem'
      }}>
        {texts.map((_, i) => (
          <div
            key={i}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: i === index ? '#2563eb' : '#cbd5e1',
              cursor: 'pointer'
            }}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default AutoFlipText
