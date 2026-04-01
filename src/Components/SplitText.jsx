import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const SplitText = ({
  text,
  className = "",
  delay = 100,
  duration = 0.6,
  ease = "easeOut",
  splitType = "chars", // "chars" | "words" | "lines"
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "100px",
  textAlign = "center",
  tag = "p",
  onLetterAnimationComplete,
}) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const animationCompletedRef = useRef(false);

  // useEffect(() => {
  //   if (document.fonts.status === "loaded") {
  //     setFontsLoaded(true);
  //   } else {
  //     document.fonts.ready.then(() => {
  //       setFontsLoaded(true);
  //     });
  //   }
  // }, []);

  // if (!fontsLoaded) return null;

  // Split text
  const splitContent = () => {
    if (splitType === "words") return text.split(" ");
    if (splitType === "lines") return text.split("\n");
    return text.split(""); // chars default
  };

  const parts = splitContent();

  // Variants for framer motion
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: delay / 1000,
      },
    },
  };

  const itemVariants = {
    hidden: from,
    visible: {
      ...to,
      transition: {
        duration,
        ease,
      },
    },
  };

  // Dynamic tag
  const Tag = tag;

  return (
    <Tag
      className={`split-parent ${className}`}
      style={{
        textAlign,
        overflow: "hidden",
        display: "inline-block",
        whiteSpace: "normal",
        wordWrap: "break-word",
        willChange: "transform, opacity",
      }}
    >
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: threshold, margin: rootMargin, once: true }}
        variants={containerVariants}
        onAnimationComplete={() => {
          if (!animationCompletedRef.current) {
            animationCompletedRef.current = true;
            onLetterAnimationComplete?.();
          }
        }}
        style={{
          display: "inline-block",
          overflow: "hidden",
        }}
      >
        {parts.map((part, i) => (
          <motion.span
            className={`${className}`}
            key={i}
            variants={itemVariants}
            style={{
              display: "inline-block",
              willChange: "transform, opacity",
            }}
          >
            {splitType === "words" ? `${part}\u00A0` : part}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
};

export default SplitText;
