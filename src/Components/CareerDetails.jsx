import React, { useState } from "react";
import ContainerWidth from "./ContainerWidth";
import CareerNavList from "./CareerDetailsNav";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const CareerDetails = ({ career = {} }) => {
  const [active, setActive] = useState(0);

  const getContent = () => {
    if (active === 0) return career.details ?? [];
    if (active === 1) return career.requirements ?? [];
    return career.responsibilities ?? [];
  };

  const content = getContent();

  return (
    <>
      <div className="mt-10 md:mt-20" />
      <Reveal width="100%">
        <div className="bg-light_teal pb-20 ">
          <CareerNavList setActive={setActive} active={active} />

          <motion.div
            className="px-4 sm:px-6 md:px-20 mt-10 md:mt-16 w-full max-w-full md:max-w-[80%] mx-auto text-p_black"
            layout
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <AnimatePresence mode="wait">
              <motion.ul
                key={active} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
                layout 
              >
                {content.length === 0 ? (
                  <motion.li
                    className="text-lg text-gray-600"
                    layout 
                  >
                    No items to show.
                  </motion.li>
                ) : (
                  content.map((item, idx) => (
                    <motion.li
                      key={idx}
                      className="text-lg text-gray-800 font-medium leading-relaxed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                      layout 
                    >
                      • {item}
                    </motion.li>
                  ))
                )}
              </motion.ul>
            </AnimatePresence>
          </motion.div>
        </div>
      </Reveal>
    </>
  );
};

export default CareerDetails;
