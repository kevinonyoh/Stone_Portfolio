import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import image1 from "../assets/Images/hero1.svg";
import image2 from "../assets/Images/hero2.svg";
import image3 from "../assets/Images/hero3.svg";

const images = [image1, image2, image3];

const MaskedImageReveal = () => {
  const DELAY = 10000;
  const SPRING_OPTIONS = {
    type: "spring",
    mass: 3,
    stiffness: 400,
    damping: 50,
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((i) => (i === images.length - 1 ? 0 : i + 1));
    }, DELAY);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="   relative w-full max-w-[30rem] lg:max-w-[25rem] xl:max-w-[30rem] max-h-[39rem] mx-auto overflow-hidden">
      <motion.div
        className="flex "
        animate={{ translateX: `-${currentImageIndex * 100}%` }}
        transition={SPRING_OPTIONS}
      >
        {images.map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt={`Slide ${i}`}
            className="  w-full max-h-[20rem] md:max-h-[25rem] md:h-auto object-cover flex-shrink-0"
            // animate={{
            //   scale: currentImageIndex === i ? 1 : 0.95,
            // }}
            transition={SPRING_OPTIONS}
            // style={{ clipPath: "polygon(27% 0, 100% 0, 100% 50%, 100% 100%, 0 100%, 0 25%)" }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default MaskedImageReveal;
