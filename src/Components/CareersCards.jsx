import React from "react";
import { careers } from "../data/careers";
import ReadMore from "./ReadMore";
import { motion } from "framer-motion";
import SpotlightCard from "./SpotLightCard";
import { Link } from "react-router-dom";

const CareersCards = () => {
  const cardVariants = {
    initial: { y: 30, opacity: 0 },
    whileInView: {
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.2,
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {careers.map((career) => {
        const isActive = career.id === 8;

        return (
          <React.Fragment key={career.id}>
            <SpotlightCard
              className="custom-spotlight-card"
              spotlightColor="rgba(0, 229, 255, 0.2)"
            >
              <motion.li
                variants={cardVariants}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={isActive ? "hovered" : undefined}
                className={`relative overflow-hidden group w-full h-full p-6 sm:p-10 rounded border  ${
                  isActive
                    ? "bg-white border-purple-700 border-spacing-2 shadow-2xl"
                    : "bg-white border-gray-200 pointer-events-none shadow-sm"
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                )}

                <div className="relative z-20 transition-colors duration-300">
                  <h2
                    className={`font-semibold text-base mb-2 ${
                      isActive
                        ? "text-slate-900 group-hover:text-white"
                        : "text-gray-500"
                    }`}
                  >
                    {career.title}
                  </h2>

                  <p
                    className={`${
                      isActive
                        ? "text-p_black group-hover:text-white"
                        : "text-gray-500"
                    }`}
                  >
                    {career.location} . <span>{career.jobType}</span>
                  </p>

                  <p
                    className={`mt-1 ${
                      isActive
                        ? "text-p_black group-hover:text-white"
                        : "text-gray-500"
                    }`}
                  >
                    {career.priceRange} <span>{career.YOE && career.YOE}</span>
                  </p>

                  <div className="mt-10">
                    {isActive ? (
                      <Link to={`/career/${career.title}/${career.id}`}>
                        <ReadMore swapColor="text-white" text="Apply Now" />
                      </Link>
                    ) : (
                      <p className="text-gray-500">
                        {career.id === 0 ? "Apply Now" : "Closed"}
                      </p>
                    )}
                  </div>
                </div>
              </motion.li>
            </SpotlightCard>
          </React.Fragment>
        );
      })}
    </ul>
  );
};

export default CareersCards;
