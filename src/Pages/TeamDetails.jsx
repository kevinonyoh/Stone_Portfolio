import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { teamData } from "../data/teamData";
import { motion } from "framer-motion";
import SplitText from "../Components/SplitText";
import Blogs from "../Sections/Blogs";
import Footer from "../Sections/Footer";
import Copy from "../Components/Copy";

const TeamDetails = () => {
  const { teamId } = useParams();
  const activeTeam = teamData.find((d) => String(d.id) === teamId);
 

  const itemVariant = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 60 },
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);

  return (
    <>
      <div className="mt-[6rem] relative">
    

        <div
          style={{
            "--containerHeight": "100vh",
            minHeight: "calc(var(--containerHeight) - 80px)",
          }}
          className="flex flex-col items-center justify-center gap-6 relative z-50 "
        >
          <motion.img
            src={activeTeam.image}
            alt={activeTeam.name}
            className="rounded-full object-cover bg-slate-200 w-64 h-64"
            // layoutId={`card-${activeTeam.id}`}
            initial={false}
            // animate={{
            //   width: "16rem",
            //   height: "16rem",
            //   borderRadius: "50%",
            // }}
            // transition={{
            //   duration: 0.5,
            //   ease: "easeInOut",
            // }}
            // onAnimationComplete={() => {
            //   setImagePosition(true);
            //   setShowOverlay(false);
            // }}
          />

         
            <div className="flex flex-col gap-6 text-center">
              <Copy>
                <h1 className="max-w-[25ch] text-center text-3xl sm:text-5xl font-bold text-black sm:leading-tight">
                  {activeTeam.name}
                </h1>
              </Copy>

              <Copy start="top 100%">
                <p className="text-center max-w-[60ch] -mt-4 text-p_black uppercase ">
                  {activeTeam.role}
                </p>
              </Copy>

              <Copy start="top 100%">
                <p className="text-center max-w-[60ch] text-p_black">
                  {activeTeam.bio}
                </p>
              </Copy>

              {/* <div className="flex items-center justify-center gap-4 -mt-4">
                {activeTeam.socialLinks[0].twitter && (
                  <motion.a
                    variants={itemVariant}
                    href={activeTeam.socialLinks[0].twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={x}
                      alt="Twitter"
                      className="w-5 h-5"
                      style={{
                        filter:
                          "brightness(0) saturate(100%) invert(12%) sepia(8%) saturate(1970%) hue-rotate(197deg) brightness(99%) contrast(94%)",
                      }}
                    />
                  </motion.a>
                )}

                {activeTeam.socialLinks[0].instagram && (
                  <motion.a
                    variants={itemVariant}
                    href={activeTeam.socialLinks[0].instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={gram}
                      alt="Instagram"
                      className="w-5 h-5"
                      style={{
                        filter:
                          "brightness(0) saturate(100%) invert(12%) sepia(8%) saturate(1970%) hue-rotate(197deg) brightness(99%) contrast(94%)",
                      }}
                    />
                  </motion.a>
                )}
                {activeTeam.socialLinks[0].linkedIn && (
                  <motion.a
                    variants={itemVariant}
                    href={activeTeam.socialLinks[0].linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={linkedIn}
                      alt="LinkedIn"
                      className="w-5 h-5"
                      style={{
                        filter:
                          "brightness(0) saturate(100%) invert(12%) sepia(8%) saturate(1970%) hue-rotate(197deg) brightness(99%) contrast(94%)",
                      }}
                    />
                  </motion.a>
                )}
              </div> */}
            </div>
          
        </div>
      </div>
      <Blogs />
      <div className="mt-10" />
      <Footer />
    </>
  );
};

export default TeamDetails;
