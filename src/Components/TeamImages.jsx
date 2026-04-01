import { teamData } from "../data/teamData";
import { motion } from "framer-motion";
import TopLeftL from "./TopLeftL";
import TopRightL from "./TopRightL";
import BottomLeftL from "./BottomLeftL";
import BottomRightL from "./BottomRightL";
import { Link } from "react-router-dom";

const lineVariants = {
  initial: { pathLength: 0 },
  hovered: { pathLength: 1 },
};

const TeamImages = ({ setSelectedTeam }) => {
  return (
    <div className=" ">
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {teamData.map((data) => (
          <motion.li
            key={data.id}
            className="overflow-hidden relative cursor-pointer group"
            initial="initial"
            whileHover="hovered"
          >
            <div className="relative bg-slate-200">
              <div className="absolute top-0 left-0 z-10">
                <TopLeftL variants={lineVariants} />
              </div>
              <div className="absolute rotate-90 top-0 right-0 z-10">
                <TopRightL variants={lineVariants} />
              </div>

              {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none"></div> */}
              {/* <Link to={`/about_us/team/${data.id}`} > */}
              <motion.img
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTeam(data.id)}
                // layoutId={`card-${data.id}`}
                src={data.image}
                loading="lazy"
                decoding="async"
                alt={`Team member ${data.name}`}
                initial={false}
                className={`w-full grayscale h-64 object-cover ${
                  data.id === 3
                    ? "object-[50%_10%]"
                    : data.id === 4
                    ? "object-[50%_80%]"
                    : data.id === 5
                    ? "object-[50%_0%]"
                    : "object-[50%_40%]"
                } rounded-none team-image`}
              />
              {/* </Link> */}

              <div className="absolute -rotate-90 bottom-0 left-0 z-10">
                <BottomLeftL variants={lineVariants} />
              </div>
              <div className="absolute -rotate-180 bottom-0 right-0 z-10">
                <BottomRightL variants={lineVariants} />
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default TeamImages;
