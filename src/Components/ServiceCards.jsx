import React from "react";
import ReadMore from "./ReadMore";
import { motion } from "framer-motion";
import Copy from "./Copy";
import { Link } from "react-router-dom";

const ServiceCards = () => {
  return (
    <ul className="grid grid-cols-1 lg:grid-cols-3 mt-10 md:mt-20 gap-6">
      {cardDetails.map((c, i) => (
        <motion.li
          initial="initial"
          whileHover="hovered"
          key={i}
          className="relative overflow-hidden group w-full p-6 rounded border border-slate-300 bg-white shadow-md"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

          <img
            src={c.icon2}
            alt={`${c.title} icon`}
            className="absolute z-10 -top-12 -right-12 w-32 opacity-10 group-hover:opacity-30 group-hover:rotate-12 transition-all duration-300"
          />

          <div className="relative z-20 mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-slate-100">
            <img src={c.icon} alt={c.title} className="w-8 h-8" />
          </div>

          <Copy>
            <h3 className="relative z-20 font-semibold text-lg text-slate-900 group-hover:text-white transition-colors duration-300">
              {c.title}
            </h3>
          </Copy>
          <Copy>
            <p className="relative z-20 text-sm mt-3 text-slate-500 group-hover:text-violet-200 transition-colors duration-300">
              {c.details}
            </p>
          </Copy>

          <div className="relative z-20 mt-5">
            <Copy>
              <Link to="/services">
              <ReadMore swapColor="text-white" text="View more" />
              </Link>
            </Copy>
          </div>
        </motion.li>
      ))}
    </ul>
  );
};

export default ServiceCards;

const cardDetails = [
  {
    icon: "/assets/Images/headset.svg",
    icon2: "/assets/Images/headset.svg",
    title: "UI/UX Design",
    details:
      "We believe design is not just about aesthetics. It's about creating seamless, intuitive, and user-centered experiences that drive engagement for your web and mobile applications.",
  },
  {
    icon: "/assets/Images/settings 1.svg",
    icon2: "/assets/Images/settings2.svg",
    title: "Website  Development",
    details:
      "From high-speed corporate sites to complex e-commerce platforms, we build robust, scalable, and secure custom websites designed for performance across all devices.",
  },
  {
    icon: "/assets/Images/code.svg",
    icon2: "/assets/Images/code2.svg",
    title: "Mobile & Desktop App Development",
    details:
      "Launch your business into the mobile and desktop ecosystem. We engineer powerful, cross-platform native and hybrid applications for iOS, Android, and all major desktop operating systems.",
  },
];
