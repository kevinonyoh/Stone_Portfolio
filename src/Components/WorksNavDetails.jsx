import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Copy from "./Copy";
import ReadMore from "./ReadMore";
import ServiceLink from "./ServiceLink";
import {
  mobileDevelopment,
  productDesign,
  webDevelopment,
} from "../data/projects";
import { Link } from "react-router-dom";
import WebsiteLink from "./WebsiteLink";
import Works from "./Works";
import { works } from "../data/works";
import UIUX from "./UIUX";
import WorksII from "./WorksII";
import HeroDesign1 from "../Sections/HeroDesign1";

const WorksNavDetails = ({ selected, tabs }) => {
  const index = tabs.indexOf(selected);
  const projects = works.filter((work) => work.type === selected);
  const filteredProjects =
    selected === "UI/UX Design"
      ? works.filter((work) => work.type === "Web Development")
      : projects;

  console.log({ selected, projects });

  return (
    <div className="mt-10 md:mt-20 mb-10 overflow-hidden ">
      <motion.div
        className="flex w-full h-fit"
        animate={{ translateX: `-${index * 100}%` }}
        transition={{
          type: "spring",
          mass: 2,
          stiffness: 250,
          damping: 40,
        }}
      >
        {tabs.map((tab, i) => {
          let currentWorks = [];
          switch (tab) {
            case "Mobile App Development":
              currentWorks = [...mobileDevelopment];
              break;
            case "UI/UX Design":
              currentWorks = [...productDesign];
              break;
            case "Web Development":
              currentWorks = [...webDevelopment];
              break;
            default:
              currentWorks = [
                ...productDesign,
                ...webDevelopment,
                ...mobileDevelopment,
              ];
              break;
          }

          return (
            <div key={i} className=" w-full h-fit flex-shrink-0 ">
              {/* {selected === "UI/UX Design" ? (
                <UIUX />
              ) : ( */}
              {/* <Works projects={selected === "All" ? works : filteredProjects} /> */}
              <WorksII
                selected={selected}
                projects={selected === "All" ? works : filteredProjects}
              />
              {/* )} */}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default WorksNavDetails;

const WorksCard = ({ details }) => {
  const ROTATION_RANGE = 20;
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 150, damping: 20 });

  const transform = useMotionTemplate`
    perspective(1000px) 
    rotateX(${xSpring}deg) 
    rotateY(${ySpring}deg)
  `;

  const handleMouseMove = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateX = (relY - 0.5) * -ROTATION_RANGE;
    const rotateY = (relX - 0.5) * ROTATION_RANGE;

    x.set(rotateX);
    y.set(rotateY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="bg-[#343434]/100 p-4 rounded-md shadow-md group self-start"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="overflow-hidden rounded-md" ref={ref}>
        <motion.img
          src={details.image}
          alt={details.name}
          loading="lazy"
          decoding="async"
          className="w-full rounded-md group-hover:scale-125"
          style={{
            transformStyle: "preserve-3d",
            transform,
          }}
          // onMouseMove={handleMouseMove}
          // onMouseLeave={handleMouseLeave}
        />
      </div>

      <div className="grid grid-cols-2 mt-4">
        <h3 className="text-white text-2xl font-krona">{details.name}</h3>

        <Link
          to={details.link}
          className="flex items-end justify-end text-[#878787]"
        >
          <motion.button
            className="border border-[#5b5b5c] px-4 text-[#878787] rounded-md w-28"
            initial="initial"
            whileHover="hovered"
          >
            <WebsiteLink swapColor="text-[#fff]" text="Website" />
          </motion.button>
        </Link>
      </div>

      <div className="flex items-center mt-4 gap-2">
        <button className="border border-[#5b5b5c] py-2 text-[#878787] rounded-md w-28">
          {details.views}% views
        </button>
        <button className="border border-[#5b5b5c] py-2 px-4 text-[#878787] rounded-md">
          x{details.conversions} Conversions
        </button>
      </div>
    </div>
  );
};
