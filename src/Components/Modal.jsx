import React, { useState, useRef } from "react";
import { teamData } from "../data/teamData";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Modal = ({ selectedTeam, setSelectedTeam }) => {
  const activeTeam = teamData.find((q) => q.id === selectedTeam);
  const [isExiting, setIsExiting] = useState(false); 
  const [isCardRounded, setIsCardRounded] = useState(false);
  const navigate = useNavigate();
  const navigatedRef = useRef(false); 

  if (!activeTeam) return null;

  const handleNameClick = (e) => {
    e.stopPropagation();
    if (!isExiting) setIsExiting(true);
  };

  const itemVariant = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 60 },
  };

  const groupVariant = {
    initial: { transition: { staggerChildren: 0.08, staggerDirection: 1 } },
    animate: { transition: { staggerChildren: 0.08 } },
    exit: { transition: { staggerChildren: 0.08, staggerDirection: -1 } }, // reverse when leaving
  };

  return (
    <AnimatePresence>
      {activeTeam && (
        <motion.div
          onClick={() => setSelectedTeam(null)}
          className="fixed inset-0 bg-black/40 z-[6000] cursor-pointer flex items-center justify-center overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[500px] mx-auto p-6 cursor-default relative z-[3000]"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <motion.div
              layoutId={`card-${activeTeam.id}`}
              className="relative overflow-hidden z-[8000] rounded w-[20rem]  md:w-[30rem] h-[20rem] md:h-[30rem]"
              style={{
                backgroundImage: `url(${activeTeam.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                marginInline: "auto",
              }}
              
              animate={
                isCardRounded
                  ? { scale: 0.86, borderRadius: "50%" }
                  : { scale: 1, borderRadius: "16px" }
              }
              transition={{ duration: 0.45, ease: "easeInOut" }}
              onAnimationComplete={() => {
                if (isCardRounded && !navigatedRef.current) {
                  navigatedRef.current = true;
                  navigate(`/team/${activeTeam.id}`);
                }
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <AnimatePresence
                onExitComplete={() => {
                  setIsCardRounded(true);
                }}
              >
                {!isExiting && (
                  <motion.div
                    key="content"
                    className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white"
                    variants={groupVariant}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <motion.h3
                      variants={itemVariant}
                      className="text-lg md:text-2xl font-bold capitalize font-krona cursor-pointer"
                      onClick={handleNameClick}
                    >
                      {activeTeam.name}
                    </motion.h3>

                    <motion.p
                      variants={itemVariant}
                      className="text-base md:text-lg mb-4 opacity-90 capitalize font-krona"
                    >
                      {activeTeam.role}
                    </motion.p>

                    <motion.div className="flex space-x-4" variants={groupVariant}>
                      {activeTeam.socialLinks[0].twitter && (
                        <motion.a
                          variants={itemVariant}
                          href={activeTeam.socialLinks[0].twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-white/20 p-2 rounded-full backdrop-blur-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img src={"/assets/Images/twitter_stones.svg"} alt="Twitter" className="w-6 h-6" />
                        </motion.a>
                      )}

                      {activeTeam.socialLinks[0].instagram && (
                        <motion.a
                          variants={itemVariant}
                          href={activeTeam.socialLinks[0].instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-white/20 p-2 rounded-full backdrop-blur-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img src={"/assets/Images/ig_stones.svg"} alt="Instagram" className="w-6 h-6" />
                        </motion.a>
                      )}

                      {activeTeam.socialLinks[0].linkedIn && (
                        <motion.a
                          variants={itemVariant}
                          href={activeTeam.socialLinks[0].linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-white/20 p-2 rounded-full backdrop-blur-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img src={"/assets/Images/linkedIn_stones.svg"} alt="LinkedIn" className="w-6 h-6" />
                        </motion.a>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
