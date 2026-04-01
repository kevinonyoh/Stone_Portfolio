import React from "react";
import { motion } from "framer-motion";
import NewsLetterBar from "./NewsLetterBar";
import ContactUsBars from "./ContactUsBars";

const ContactBoard = () => {
  return (
    <div className="overflow-hidden">
      <motion.div
        className="bg-[#074BEE] p-16 relative "
        //   initial={{ x: 50, opacity: 0 }}
        //   animate={{ x: 0, opacity: 1 }}
        //   transition={{ duration: ".5", delay: 0.8 }}
      >
        <div className="absolute rotate-90 right-[8.1rem] -top-[18.6rem] h-full z-10 ">
          <ContactUsBars />
        </div>
        <div className="absolute  -left-[9.2rem] -bottom-[17.3rem] h-full z-10 ">
          <ContactUsBars />
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <p className="text-slate-100/40">Location</p>
          <motion.div
            className="border my-4 border-slate-200/15"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, ease: "easeInOut" }}
          ></motion.div>
          <p className="text-lg font-medium text-white">
            FarRockaway Queens New York, US
          </p>
          <p className="text-lg font-medium text-white">
            Ring Road, Ibadan Nigeria
          </p>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.3 }}
          className="mt-16"
        >
          <p className="text-slate-100/40">Working Hour</p>
          <motion.div
            className="border my-4 border-slate-200/15"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
          ></motion.div>
          <p className="text-lg font-medium text-white">Monday to Friday</p>
          <p className="text-lg font-medium text-white">9:00 AM to 8:00 PM</p>
          <p className="text-slate-100/30">
            Our Support Team is available 24Hrs
          </p>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut", delay: 0.6 }}
          className="mt-16"
        >
          <p className="text-slate-100/40">Contact Us</p>
          <motion.div
            className="border my-4 border-slate-200/15"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.6 }}
          ></motion.div>
          <p className="text-lg  text-white">08162092523</p>
          <p className="text-lg  text-white">Hello@stoneshq.com</p>
         
          {/* <p className="text-slate-100/30">Our Support Team is available 24Hrs</p> */}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactBoard;
