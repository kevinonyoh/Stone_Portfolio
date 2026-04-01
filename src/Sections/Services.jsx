import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import Button from "../Components/Button";
import ButtonShapes from "../Components/ButtonShapes";
import ServiceCards from "../Components/ServiceCards";
import Copy from "../Components/Copy";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <div className="bg-light_teal  py-10 md:py-[6rem]">
      <ContainerWidth>
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-10">
            <div>
              <Reveal>
                <h1 className="text-sm text-black font-medium uppercase tracking-widest">
                  OUR SERVICES
                </h1>
              </Reveal>
              <div >
                <Copy>
                  <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w[25ch] leading-snug  sm:leading-tight">
                    We build software solutions that solves client's business
                    challenges.
                  </h2>
                </Copy>
                <div className=" mt-4 sm:mt-8" />
                <Reveal>
                  <Link to="/services">
                  <Button className="capitalize text-[#dfe8fd] relative overflow-visible">
                    See More 
                  </Button>
                  </Link>
                </Reveal>
              </div>
            </div>
            <div className=" w-full flex justify-end">
              <Copy>
                <p className="text-base font-normal text-p_black max-w-[55ch] mt-0 md:mt-5">
                  Our dedicated team is a balanced mix of analyst, creatives,
                  innovators, and self-confessed perfectionists. Each person
                  contributes unique skills and perspectives, from data-driven
                  insights to imaginative design and detail-focused execution.
                  This blend of talents allows us to approach challenges from
                  every angle, collaborate effectively, and deliver results that
                  consistently exceed expectations.
                </p>
              </Copy>
            </div>
          </div>
          {/* <Reveal> */}
            <ServiceCards />
          {/* </Reveal> */}
        </section>
      </ContainerWidth>
    </div>
  );
};

export default Services;
