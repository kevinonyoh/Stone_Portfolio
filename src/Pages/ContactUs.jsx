import React, { useEffect } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import Stats from "../Components/Stats";
import { motion } from "framer-motion";
import ReadMore from "../Components/ReadMore";
import AboutUsCarousel from "../Components/AboutUsCarousel";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import StoryMarquee from "../Components/StoryMarquee";
import ContactBoard from "../Components/ContactBoard";
import ContactForm from "../Components/ContactForm";
import Footer from "../Sections/Footer";
import Copy from "../Components/Copy";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";
import GoogleMap from "../Components/GoogleMap";

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);
  return (
    <>
      <ContainerWidth>
        <section className="mt-[7rem] md:mt-[10rem] pb-0 md:pb-[6rem] px-0 sm:px-6 md:px-20 ">
          <SvgBoxBlue2 color="#00FF54" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-4">
            <div>
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: ".5", delay: 0.25 }}
              >
                <Reveal>
                  <h1 className="text-sm text-black font-medium tracking-widest">
                    CONTACT US
                  </h1>
                </Reveal>
                <div>
                  <Copy>
                    <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                      Have a Question? <br /> Let's Get in Touch with us 👋
                    </h2>
                  </Copy>
                </div>
                <div className="mt-0 sm:mt-10">
                  <Copy>
                    <p className="text-base font-normal text-p_black max-w-[55ch] mt-4">
                      Fill up the Form and our team will get back to within 24
                      hrs
                    </p>
                  </Copy>
                </div>
              </motion.div>
              <ContactForm />
            </div>
            <div>
              <div className=" w-full h-full ">
                <div className="max-w-full md:max-w-[32rem] mx-auto w-full">
                  <ContactBoard />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <motion.img src={mapImage} alt="Image of a map directing to companies location" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} /> */}

        <GoogleMap />
        <div className="mb-10" />
      </ContainerWidth>

      <Footer />
    </>
  );
};

export default ContactUs;
