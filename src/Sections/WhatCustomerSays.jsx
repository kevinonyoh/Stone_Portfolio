import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import MissionBoard from "../Components/MissionBoard";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import Carousel from "../Components/Carousel";
// import QuoteIcon from "../assets/Images/Quote.svg";
import Copy from "../Components/Copy";

const WhatCustomerSays = () => {
  const images = ["/assets/Images/client.jpeg", "/assets/Images/client1.jpeg"];
  return (
    <div className="bg-light_blue py-10 md:py-[6rem] mt-10 md:mt-20">
      <ContainerWidth>
        <section>
          <div className="grid  grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <div>
                <SvgBoxBlue />
                <div className="mt-4" />
                <Copy>
                  <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                    Our customers love what we do
                  </h2>
                </Copy>
                <Copy>
                  <h3 className="text-p_black text-lg font-medium mt-2">
                    Transform your idea into reality with Stones HQ
                  </h3>
                </Copy>
              </div>
              <Copy>
                <p className="text-base font-normal text-p_black max-w-[55ch] mt-5">
We build high-performance web and mobile applications tailored to your business goals, helping you launch, scale, and stay ahead in a competitive market.
                </p>
              </Copy>

              <Reveal>
                <div className="flex items-center gap-4 mt-4">
                  {images.map((d, i) => (
                    <img src={d} key={i} alt={`Customer image ${i + 1}`} className="w-10 h-10 object-cover object-center rounded-full flex-shrink-0" />
                  ))}
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="text-black capitalize -mt-4 sm:mt-2 font-medium text-xs">
                    <span className="font-semibold"> 30+</span> Customer Reviews
                  </p>
                </Reveal>
              </div>
            </div>
            <div className=" w-full flex justify-end relative ">
              <div style={{ position: "relative" }}>
                <Reveal>
                  <div className="mx-auto max-w-[90%] w-full">
                    <Carousel
                      baseWidth={
                        window.innerWidth <= 500
                          ? 350
                          : window.innerWidth <= 1024
                          ? 500
                          : 600
                      }
                      autoplay={true}
                      autoplayDelay={3000}
                      pauseOnHover={true}
                      loop={true}
                      round={false}
                    />
                  </div>
                </Reveal>
                <img
                  src={"/assets/Images/Quote.svg"}
                  alt="quote icon"
                  className="absolute -top-4 right-12"
                />
              </div>
            </div>
          </div>
        </section>
      </ContainerWidth>
    </div>
  );
};

export default WhatCustomerSays;
