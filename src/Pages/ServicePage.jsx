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
import SplitText from "../Components/SplitText";
import PrivacyPolicyBars from "../Components/PrivacyPolicyBars";
import Copy from "../Components/Copy";
import { useLocation } from "react-router-dom";
import SvgBoxBlue2 from "../Components/SvgBoxBlue2";
// import shapes from "../assets/Images/serviceShapes.svg";
// import code2 from "../assets/Images/code2.svg";
// import code from "../assets/Images/code.svg";
// import headset from "../assets/Images/headset.svg";
// import settings from "../assets/Images/settings 1.svg";
// import settings2 from "../assets/Images/settings2.svg";

const ServicePage = () => {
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
          <div className="flex items-center justify-between -mb-4">
            <SvgBoxBlue2 key={location.pathname} />
            <img src={"/assets/Images/serviceShapes.svg"} alt="" />
          </div>
          <div>
            <motion.div>
              <div className="mt-2">
                <Copy>
                  <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] sm:leading-tight">
                    See all the services that we can offer you.
                  </h2>
                </Copy>
                <ul className="grid grid-cols-1 lg:grid-cols-3 mt-10 md:mt-20 gap-6">
                  {cardDetails.map((c, i) => (
                    <motion.li
                      initial="initial"
                      whileHover="hovered"
                      key={i}
                      className="relative overflow-hidden group w-full p-6 rounded border border-slate-300 bg-white shadow-md"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

                      <img
                        src={c.icon2}
                        alt={`${c.title} icon`}
                        className="absolute z-10 -top-12 -right-12 w-32 opacity-10 group-hover:opacity-30 group-hover:rotate-12 transition-all duration-300"
                      />

                      <div className="relative z-20 mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-slate-100">
                        <img src={c.icon} alt={c.title} className="w-8 h-8" />
                      </div>

                      <Copy>
                        <h3 className="relative z-20 font-semibold text-lg text-slate-900 group-hover:text-white transition-colors duration-300">
                          {c.title}
                        </h3>
                      </Copy>
                      <Copy>
                        <p className="relative z-20 text-sm mt-3 text-slate-500 group-hover:text-violet-200 transition-colors duration-300">
                          {c.details}
                        </p>
                      </Copy>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>
      </ContainerWidth>
      <Footer />
    </>
  );
};

export default ServicePage;

const cardDetails = [
  {
    icon: "/assets/Images/code2.svg",
    icon2: "/assets/Images/code2.svg",
    title: "UI/UX Design",
    details:
      "We believe design is not just about aesthetics. It's about creating seamless, intuitive, and user-centered experiences that drive engagement for your web and mobile applications.",
  },
  {
    icon: "/assets/Images/settings 1.svg",
    icon2: "/assets/Images/settings2.svg",
    title: "Website  Development",
    details:
      "From high-speed corporate sites to complex e-commerce platforms, we build robust, scalable, and secure custom websites designed for performance across all devices.",
  },
  {
    icon: "/assets/Images/code2.svg",
    icon2: "/assets/Images/code2.svg",
    title: "Mobile & Desktop App Development",
    details:
      "Launch your business into the mobile and desktop ecosystem. We engineer powerful, cross-platform native and hybrid applications for iOS, Android, and all major desktop operating systems.",
  },
  {
    icon: "/assets/Images/code2.svg",
    icon2: "/assets/Images/code2.svg",
    title: "Enterprise Software Development & IT Consulting",
    details:
      "Transform your operations with bespoke solutions. We develop custom enterprise resource planning (ERP) systems, management tools, and provide strategic IT consulting to optimize your business processes.",
  },
  {
    icon: "/assets/Images/settings 1.svg",
    icon2: "/assets/Images/settings2.svg",
    title: "Graphic Design & Branding",
    details:
      "Unlock the full potential of your digital presence with professional visual assets. We provide comprehensive graphic design, logo creation, and corporate branding services that tell your unique story.",
  },
  {
    icon: "/assets/Images/code2.svg",
    icon2: "/assets/Images/code2.svg",
    title: "Quality Assurance (QA) Testing",
    details:
      "Ensure your product is flawless before launch. Our rigorous manual and automated QA testing services identify and resolve bugs, guaranteeing reliable and high-performing software.",
  },
  {
    icon: "/assets/Images/code2.svg",
    icon2: "/assets/Images/code2.svg",
    title: "POS (Point-of-Sale) Development",
    details:
      "Streamline your retail operations with a custom POS solution. We design and develop secure and feature-rich point-of-sale systems that simplify transactions and inventory management.",
  },
  {
    icon: "/assets/Images/settings 1.svg",
    icon2: "/assets/Images/settings2.svg",
    title: "Technology Academy & Training",
    details:
      "Empower yourself or your team with the skills to shape the digital landscape. Our comprehensive technology academy offers hands-on training in web, app development, and the latest industry tools.",
  },
  {
    icon: "/assets/Images/code2.svg",
    icon2: "/assets/Images/code2.svg",
    title: "Systems Maintenance & Support",
    details:
      "Keep your technology running smoothly long after launch. We offer reliable ongoing maintenance, performance monitoring, and technical support to ensure maximum uptime and security for your products.",
  },
];
