import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MissionBarVertical from "./MissionBarVertical";
import MissionBar from "./MissionBar";

const images = [
  "/assets/Images/aboutus1.webp",
  "/assets/Images/aboutus2.webp",
  "/assets/Images/aboutus3.webp",
];
const AboutUsCarousel = () => {
  const DELAY = 5000;
  const SPRING_OPTIONS = {
    type: "spring",
    mass: 3,
    stiffness: 400,
    damping: 50,
  };

  const imageRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    }, DELAY);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-[30rem] lg:max-w-[25rem] xl:max-w-[30rem] max-h-[39rem] mx-auto overflow-hidden">
      {/* Carousel images */}
      <motion.div
        ref={imageRef}
        className="flex"
        animate={{ translateX: `-${currentImageIndex * 100}%` }}
        transition={{ ease: "easeInOut", duration: 0.5 }}
      >
        {images.map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt={`Slide ${i}`}
            className="w-full h-auto object-cover flex-shrink-0"
            style={{ y }}
          />
        ))}
      </motion.div>

      <div className="h-full overflow-hidden">
        <div className="absolute -top-[12rem]  right-0 h-full flex items-center z-10 ">
          <MissionBar height={16} />
        </div>
      </div>
    </div>
  );
};

export default AboutUsCarousel;
