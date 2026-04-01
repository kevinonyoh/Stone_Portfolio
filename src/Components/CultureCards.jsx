import React from "react";
import ReadMore from "./ReadMore";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const CultureCards = () => {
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
    <>
      <div className="mt-20" />
      <Reveal width="100%">
        <ul className="grid grid-cols-1 lg:grid-cols-3  gap-4 sm:gap-6 place-items-center mx-auto  max-w-full  md:max-w-[90%] lg:max-w-full w-full">
          {cardDetails.slice(0, 3).map((c, i) => (
            <motion.li
              variants={cardVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hovered"
              key={i}
              className="relative overflow-hidden group w-full p-6 rounded border border-slate-300 bg-white shadow-sm  h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

              <span className="absolute text-3xl z-10 -top-12 -right-12 w-32 opacity-10 group-hover:opacity-30 group-hover:rotate-12 transition-all duration-300">
                {c.icon}
              </span>

              <div className="relative text-2xl z-20 mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD3AF80]">
                {c.icon}
              </div>

              <h3 className="relative z-20 font-semibold text-lg text-slate-900 group-hover:text-white transition-colors duration-300">
                {c.title}
              </h3>

              <p className="relative z-20 text-sm mt-3 text-slate-500 group-hover:text-violet-200 transition-colors duration-300">
                {c.details}
              </p>
            </motion.li>
          ))}
        </ul>
         <ul className="grid mt-4 sm:mt-6 grid-cols-1 lg:grid-cols-2  gap-4 sm:gap-6 place-items-center mx-auto  max-w-full  md:max-w-[90%] lg:max-w-full w-full">
          {cardDetails.slice(3, 5).map((c, i) => (
            <motion.li
              variants={cardVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hovered"
              key={i}
              className="relative overflow-hidden group w-full p-6 rounded border border-slate-300 bg-white shadow-sm  h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

              <span className="absolute text-3xl z-10 -top-12 -right-12 w-32 opacity-10 group-hover:opacity-30 group-hover:rotate-12 transition-all duration-300">
                {c.icon}
              </span>

              <div className="relative text-2xl z-20 mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD3AF80]">
                {c.icon}
              </div>

              <h3 className="relative z-20 font-semibold text-lg text-slate-900 group-hover:text-white transition-colors duration-300">
                {c.title}
              </h3>

              <p className="relative z-20 text-sm mt-3 text-slate-500 group-hover:text-violet-200 transition-colors duration-300">
                {c.details}
              </p>
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </>
  );
};

export default CultureCards;

const cardDetails = [
  {
    icon: "⏲",
    icon2: "⏲",
    title: "Flexible working time",
    details:
      "We trust our team to get the job done. Enjoy the freedom of a hybrid remote/in-office policy and flexible working hours that fit your life. We focus on results, not clock-watching.",
  },
  {
    icon: "🏡",
    icon2: "🏡",
    title: "Continuous Learning",
    details:
      " Your growth is our priority. We offer an annual budget for courses, conferences, certifications, and books. Stay sharp and advance your expertise in the latest technologies.",
  },
  {
    icon: "😷",
    icon2: "😷",
    title: "Wellness & Time Off",
    details:
      "Recharge and take care of yourself. We offer a competitive PTO package, paid sick leave, and dedicated mental health days to ensure you have the time you need away from the keyboard.",
  },

  {
    icon: "💪",
    icon2: "💪",
    title: "Gym membership",
    details:
      "We support your physical health! Take advantage of our subsidized gym membership program to stay active, relieve stress, and maintain a healthy lifestyle.",
  },
  {
    icon: "🎉",
    icon2: "🎉",
    title: "Annual retreats",
    details:
      "Unplug, connect, and celebrate our achievements! Every year, we sponsor a fully covered company retreat to an exciting location. It's a chance to bond with colleagues, align on future goals, and recharge as a team.",
  },
];
