import React, { useEffect, useState } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import ContainerHeight from "../Components/ContainerHeight";
import HeroOne from "../Components/HeroOne";
import HeroTwo from "../Components/HeroTwo";
import HeroThree from "../Components/HeroThree";
import { motion } from "framer-motion";

const Hero = () => {
  const [changeHero, setChangeHero] = useState(0);

  const heroSlides = [
    <HeroOne changeHero={changeHero} />,
    <HeroTwo changeHero={changeHero} />,
    <HeroThree changeHero={changeHero} />,
  ];
  const DELAY = 6000;

  useEffect(() => {
    const interval = setInterval(() => {
      setChangeHero((pv) => (pv === heroSlides.length - 1 ? 0 : pv + 1));
    }, DELAY);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <>
      <div
        className="bg-[#16161C] z-10 relative overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke-width='2' stroke='%2318181b'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
        }}
      >
        <ContainerWidth>
          <div className="overflow-hidden">
            <ContainerHeight>
              <motion.div
                className="flex "
                animate={{ x: `-${changeHero * 100}%` }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {heroSlides.map((slide, i) => (
                  <div key={i} className="w-full flex-shrink-0">
                    {slide}
                  </div>
                ))}
              </motion.div>

              <div className="flex items-center justify-center gap-2 mt-4 ">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setChangeHero(i)}
                    className={`w-3 h-3 rounded-full transition ${
                      changeHero === i ? "bg-green scale-110" : "bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </ContainerHeight>
          </div>
        </ContainerWidth>
      </div>
    </>
  );
};

export default Hero;
