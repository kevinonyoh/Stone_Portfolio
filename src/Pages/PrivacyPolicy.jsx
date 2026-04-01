import React, { useEffect } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import { motion } from "framer-motion";
import Footer from "../Sections/Footer";
import PrivacyPolicyBars from "../Components/PrivacyPolicyBars";
import Copy from "../Components/Copy";
import { useLocation } from "react-router-dom";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, []);
  const location = useLocation();
  return (
    <>
      <ContainerWidth>
        <section className="mt-[7rem] md:mt-[10rem] pb-[6rem] px-0 sm:px-6 md:px-20 ">
          <div className="flex items-center justify-between">
            <SvgBoxBlue2 color="#FFD3AF" key={location.pathname} />
            <img src={"/assets/Images/shape_privacy.svg"} alt="" />

          </div>
          <div>
            <motion.div>
              <div className="mt-2" >
                <Copy>
                  <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] sm:leading-tight">
                    Privacy Policy
                  </h2>
                </Copy>
              </div>
              <div className="-mt-2">
                <Copy>
                  <p className="text-base font-normal text-p_black mt-4">
                    Last Updated on 27th January 2021
                  </p>
                </Copy>
              </div>
            </motion.div>
          </div>
          <div className="bg-light_teal pb-12 md:pb-20 mt-12 relative">
            <div className="px-6 md:px-8 pt-10 md:pt-16 w-full max-w-full md:max-w-[85%] mx-auto">
              <Copy>
                <h1 className="text-3xl sm:text-4xl font-bold text-black sm:leading-tight text-left">
                  Transform Your Idea Into Reality with Stones a Leading Digital
                  Agency
                </h1>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  Writing UX copies can be a little frustrating and confusing,
                  and sometimes we are unsure about how to get the right word.
                  To crack the code for the UX copies, we at Zeta Design wanted
                  to build a Figma plugin for the larger design community. The
                  plugin is called the Ghost UXWriter and has a set of UX copies
                  cataloged and categorized with a voice and tone variation
                  ranging from plain, casual to playful. The intention to build
                  this Figma plugin originated from our Medium blog post,
                  ‘Designing voice and tone for error messages.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  Writing UX copies can be a little frustrating and confusing,
                  and sometimes we are unsure about how to get the right word.
                  To crack the code for the UX copies, we at Zeta Design wanted
                  to build a Figma plugin for the larger design community. The
                  plugin is called the Ghost UXWriter and has a set of UX copies
                  cataloged.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  Writing UX copies can be a little frustrating and confusing,
                  and sometimes we are unsure about how to get the right word.
                  To crack the code for the UX copies, we at Zeta Design wanted
                  to build a Figma plugin for the larger design community. The
                  plugin is called the Ghost UXWriter and has a set of UX copies
                  cataloged.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  Writing UX copies can be a little frustrating and confusing,
                  and sometimes we are unsure about how to get the right word.
                  To crack the code for the UX copies, we at Zeta Design wanted
                  to build a Figma plugin for the larger design community. The
                  plugin is called the Ghost UXWriter and has a set of UX copies
                  cataloged.
                </p>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  Writing UX copies can be a little frustrating and confusing,
                  and sometimes we are unsure about how to get the right word.
                  To crack the code for the UX copies, we at Zeta Design wanted
                  to build a Figma plugin for the larger design community. The
                  plugin is called the Ghost UXWriter and has a set of UX copies
                  cataloged.
                </p>
              </Copy>
              <Copy>
                <h2 className="text-xl sm:text-2xl font-bold text-black sm:leading-tight text-left mt-8">
                  We disclose your information in the following manner:
                </h2>
              </Copy>
              <Copy>
                <p className=" mt-6 text-p_black">
                  Business partners, suppliers and sub-contractors
                  (“Affiliates”): Affiliates may use this information to help
                  provide, understand, and improve our services and Affiliate’s
                  own services for the performance of any contract we enter into
                </p>
              </Copy>

              <Copy>
                <p className=" mt-6 text-p_black">
                  Financial Institutions and Auditors: In order to complete
                  third party financial, technical and legal audits of our
                  operations to help us operate our business, we may need to
                  share your information with financial institutions and
                  auditors.
                </p>
              </Copy>

              <Copy>
                <p className=" mt-6 text-p_black">
                  Advertisers and Advertising Networks: To provide you with
                  select and serv e relevant advertisements to you and others,
                  we may share your data with advertiser sand advertising
                  networks. We do not disclose your Personal Information or
                  Sensitive Personal Information to our advertisers, but we may
                  provide them with aggregate information about our users (for
                  example, we may inform them that any given number of
                  participants in a specified age group who clicked on their
                  advertisement on any given day). We may also use such
                  aggregate information to help advertisers reach the kind of
                  audience they want to target.
                </p>
              </Copy>
            </div>
            <motion.div
              className="absolute left- 0 -bottom-[10.5rem] -rotate-90"
              initial="initial"
              whileInView={"hovered"}
            >
              <PrivacyPolicyBars lastBoxColor="#444CFC" />
            </motion.div>
          </div>
        </section>
      </ContainerWidth>
      <Footer />
    </>

  );
};

export default PrivacyPolicy;
