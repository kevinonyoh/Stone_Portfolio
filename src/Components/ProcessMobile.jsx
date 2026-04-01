import { ReactLenis } from "lenis/dist/lenis-react";
import { motion } from "framer-motion";
import { cardDetails } from "../data/processData";
import Copy from "./Copy";

const ProcessMobile = () => {
  return (
    <motion.div className=" flex flex-col items-center justify-between px-0 md:px-3">
      {cardDetails.map((details) => (
        <motion.div
          initial={{ y: 48, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ ease: "easeInOut", duration: 0.75 }}
          key={details.id}
          className="border-b border-zinc-800 w-full my-4"
        >
          {/* <Copy> */}
            <div className="flex items-center justify-between mb-2 ">
              <div className="flex items-center gap-2 ">
                <div className="p-3 rounded-full flex items-center justify-center bg-red-100 flex-shrink-0">
                  <img src={details.icon} alt="image icon" />
                </div>
                <p className="font-semibold text-base ">{details.title}</p>
              </div>
              <p className="text-4xl font-bold text-[#d5d5d9] text-right font-krona ">
                0{details.id}
              </p>
            
            </div>
          {/* </Copy> */}
          <Copy>
            <p className="text-sm font-normal text-p_black mb-6">
              {details.details}
            </p>
          </Copy>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProcessMobile;
