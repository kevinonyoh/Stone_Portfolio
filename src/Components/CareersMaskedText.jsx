import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CareersMaskedText = () => {
  const imageUrl =
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80";

  const scrollRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

  return (
    <motion.div
      className="-mt-12 "
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ease: "easeInOut", duration: 0.5, delay: 1 }}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="py-20 text-center">
          <motion.h3
            ref={scrollRef}
            className=" font-extrabold leading-none text-[4rem] md:text-[9rem] lg:text-[11rem]"
            style={{
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            //   y,
            }}
          >
            Careers
          </motion.h3>
        </div>
      </div>
    </motion.div>
  );
};

export default CareersMaskedText;
