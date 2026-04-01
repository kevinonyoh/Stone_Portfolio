import { motion } from "framer-motion";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setText } from "../tabSlice";

const WorksNav = ({ selected, setSelected, tabs }) => {
  return (
    <div className="px-4 overflow-x-scroll md:overflow-hidden  text-[#1E1E1E] flex items-center justify-between gap-6 pt-10 border-b-2  ">
      {tabs?.map((tab) => (
        <Chip
          text={tab}
          selected={selected === tab}
          setSelected={setSelected}
          key={tab}
        />
      ))}
    </div>
  );
};

const Chip = ({ text, selected, setSelected }) => {
  const dispatch = useDispatch();
  const handleClick = (tab) => {
    dispatch(setText(tab));
    setSelected(text);
  };
  return (
    <button
      onClick={() => handleClick(text)}
      className={` text-nowrap ${
        selected ? "text-[#1E1E1E] " : "text-[#1E1E1E] font-medium"
      } text-sm transition-colors px-4 lg:px-6 py-4 rounded-md relative`}
    >
      <span className="relative z-10">{text}</span>
      {selected && (
        <motion.span
          layoutId="tab"
          transition={{ type: "spring", duration: 0.5 }}
          className="absolute inset-0 z-0 bg-light_teal  text-[#1E1E1E] rounded-md md:rounded-none"
        ></motion.span>
      )}
    </button>
  );
};

export default WorksNav;
