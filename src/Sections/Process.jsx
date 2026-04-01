import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import Button from "../Components/Button";
import ButtonShapes from "../Components/ButtonShapes";
import ServiceCards from "../Components/ServiceCards";
import ProcessCards from "../Components/ProcessCards";
import ProcessMobile from "../Components/ProcessMobile";
import Copy from "../Components/Copy";

const Process = () => {
  return (
    <div className=" pt-10  md:pt-[6rem]">
        <ContainerWidth>
          <section>
            <div>
              <div>
                <Reveal>
                  <h1 className="text-sm text-black font-medium uppercase tracking-widest">
                    OUR PROCESS
                  </h1>
                </Reveal>
                <div>
                  <Copy>
                    <h2 className="text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                      The process we are working With Our client Worlwide.
                    </h2>
                  </Copy>
                  <div className="mt-4" />
                  <Copy>
                    <p className="text-base font-normal text-p_black max-w-[55ch]">
                      Embark on a Journey of Excellence: Unraveling the Layers
                      of Success with Stones HQ's Methodical Innovation
                    </p>
                  </Copy>
                </div>
              </div>
              <div className="mt-10" />
                {window.innerWidth >= 1024 ? (
              <Reveal>
                  <ProcessCards />
              </Reveal>
                ) : (
                  <ProcessMobile />
                )}
            </div>
          </section>
        </ContainerWidth>
    </div>
  );
};

export default Process;
