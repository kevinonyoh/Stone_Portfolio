import React from "react";
import Navbar from "../Components/Navbar";
import ContainerWidth from "../Components/ContainerWidth";
import ContainerHeight from "../Components/ContainerHeight";
import SplitText from "../Components/SplitText";
import CareersMaskedText from "../Components/CareersMaskedText";
import Positions from "../Components/Positions";
import Culture from "../Sections/Culture";
import Footer from "../Sections/Footer";
import Copy from "../Components/Copy";

const Career = () => {
  return (
    <>
      <div className=" mt-[7rem] lg:mt-[10rem] ">
        <ContainerWidth>
          <div className="text-center w-full ">
            <div className="flex items-center justify-center flex-col gap-4">
              <h1 className="text-sm text-black font-medium tracking-[.3rem] mb-2">
                CAREER AT STONES
              </h1>
              <Copy>
                <h1 className="max-w-[25ch]  text-center text-3xl sm:text-5xl font-bold text-black sm:leading-tight">
                  We hired people who are Always Passionate about what they do.
                </h1>
              </Copy>
              <Copy delay={0.8}>
                <p className="text-center max-w-[62ch] mt-4 text-p_black">
                  We believe that real passion leads to revolutionary work. At
                  Stones, you won't just find a job, you'll find a community of
                  innovators dedicated to pushing boundaries. Join us to apply
                  your unique talents and make a tangible impact on our mission
                  and our industry.
                </p>
              </Copy>
            </div>
          </div>
        </ContainerWidth>
      </div>
      <CareersMaskedText />
      <Positions />
      <Culture />
      <Footer />
    </>
  );
};

export default Career;
