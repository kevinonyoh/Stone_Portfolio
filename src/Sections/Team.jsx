import React, { useRef, useState } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import Stats from "../Components/Stats";
import {  motion } from "framer-motion";
import ReadMore from "../Components/ReadMore";
import AboutUsCarousel from "../Components/AboutUsCarousel";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import MissionBar from "../Components/MissionBar";
import Story from "../Sections/Story";
import Expertise from "../Sections/Expertise";
import TeamImages from "../Components/TeamImages";
import Modal from "../Components/Modal";
import Copy from "../Components/Copy";

const Team = () => {
  const scrollRef = useRef(null);
  const [selectedTeam, setSelectedTeam] = useState(null);

  //   const { scrollYProgress } = useScroll({
  //     target: scrollRef,
  //     offset: ["start end", "end start"],
  //   });

  //   const y4 = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);

  return (
    <>
      <ContainerWidth>
        <section className="mt-10 md:mt-20">
          <div>
            <div>
              <SvgBoxBlue />
              <Reveal>
                <h1 className="text-sm text-black font-medium tracking-widest mt-4">
                  MEET THE TEAM
                </h1>
              </Reveal>
              <div>
                <Copy>
                  <h2 className="sm:leading-tight text-3xl sm:text-5xl font-bold text-black max-w-[25ch] ">
                    Teamwork is the only way we work
                  </h2>
                </Copy>
                <Copy>
                  <p className="text-base font-normal text-p_black max-w-[55ch] ">
                    We have a team of experienced professionals who are experts
                    in their field. We are committed to providing our clients
                    with the highest quality of service.
                  </p>
                </Copy>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <TeamImages setSelectedTeam={setSelectedTeam} />
            {/* <Modal selectedTeam={selectedTeam} setSelectedTeam={setSelectedTeam}  /> */}
          </div>
        </section>
      </ContainerWidth>
    </>
  );
};

export default Team;
