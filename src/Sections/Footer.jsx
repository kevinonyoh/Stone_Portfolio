import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import { motion } from "framer-motion";
import ReadMore from "../Components/ReadMore";
import { ContactRect } from "../Components/SvgBoxBlue";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Copy from "../Components/Copy";
import { year } from "../data/blog";

const socials = [
  {
    icon: "/assets/Images/facebook_stones.svg",
    url: "https://www.facebook.com/share/1JDB4bbtjD/?mibextid=wwXIfr",
  },
  {
    icon: "/assets/Images/twitter_stones.svg",
    url: "https://x.com/stones_hq?s=21",
  },
  {
    icon: "/assets/Images/ig_stones.svg",
    url: "https://www.instagram.com/stones_hq_?igsh=MTl1bW82a3Y5eWd4ag%3D%3D&utm_source=qr",
  },
  {
    icon: "/assets/Images/linkedIn_stones.svg",
    url: "https://www.linkedin.com/company/stoneshq/",
  },
];

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = () => {
    if (location.pathname === "/") {
      // Already on home → scroll
      const section = document.getElementById("testimonial");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to home and trigger scroll
      navigate("/", { state: { scrollToTestimonial: true } });
    }
  };



  return (
    <div className="bg-white">
      <ContainerWidth>
        <div className="grid grid-cols-1 md:grid-cols-[32%_68%] lg:grid-cols-[38%_60%] px-0 sm:px-20 py-0 md:pb-10 pt-10">
          <div className="flex flex-col gap-6">
            <div>
              <Copy>
                <h2 className="text-2xl sm:text-4xl font-bold text-black max-w-[25ch]">
                  Let's make <br /> something special
                </h2>
              </Copy>
            </div>
            <div>
              <Copy>
                <h3 className="text-2xl font-bold text-black">
                  Let's talk! 🤙
                </h3>
              </Copy>
              <div className="mt-4">
                <Copy>
                  <p className="text-lg font-medium text-black">08162092523</p>
                </Copy>
                <Copy>
                  <p className="text-lg font-medium text-black">
                    hello@stoneshq.com
                  </p>
                </Copy>
                <Copy>
                  <p className="text-sm font-medium text-black">
                    Monday - Sunday
                  </p>
                </Copy>
                <Copy>
                  <p className="text-lg font-medium text-black mt-5">
                    FarRockaway Queens New York, US.
                  </p>
                </Copy>
                <Copy>
                  <p className="text-lg font-medium text-black ">
                    Ring Road, Ibadan Nigeria
                  </p>
                </Copy>
              </div>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3">
              {footerLinks.map((l, index) => {
                return (
                  <ul
                    key={l.id}
                    className="text-black flex flex-col items-start font-medium sm:pt-0 relative"
                  >
                    <motion.div
                      className="absolute left-0 top-0 h-[2px] w-full bg-[#2325362B] sm:hidden mt-4"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeInOut",
                        delay: index * 0.12,
                      }}
                      style={{ transformOrigin: "left center" }}
                    />

                    <motion.div
                      className="absolute left-0 top-0 h-[2px] bg-blue-500 my-4"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: index * 0.1,
                      }}
                    />

                    {l.links.map((n, idx) => {
                      const path = "/" + n.toLowerCase().replace(/\s+/g, "_");

                      const contactTriggers = [
                        "technical support",
                        "testing",
                        "development",
                        "aws/azure",
                        "consulting",
                        "information technology",
                      ];

                      const goTo = contactTriggers.includes(n.toLowerCase())
                        ? "/contact_us"
                        : n.toLowerCase() === "testimonial"
                        ? "/"
                        : n === "Home"
                        ? "/"
                        : path;

                      return (
                        <li
                          key={idx}
                          className="text-sm hover:text-blue-500 transition-colors hover:underline mt-6 cursor-pointer"
                        >
                          <Copy>
                            {n.toLowerCase() === "testimonial" ? (
                              <button onClick={handleNav}>{n}</button>
                            ) : (
                              <Link to={goTo}>{n}</Link>
                            )}
                          </Copy>
                        </li>
                      );
                    })}
                  </ul>
                );
              })}
            </div>

            <div className="text-left md:text-right mt-2 md:mt-8">
              <Reveal>
                <motion.div
                  initial="initial"
                  whileHover={"hovered"}
                  className="max-w-fit flex items-center gap-2"
                >
                  <ContactRect />
                  <Link to={"/contact_us"}>
                    <ReadMore swapColor="text-blue" text="Contact Us" />
                  </Link>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>

        <motion.div
          className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 "
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ transformOrigin: "left center" }}
        />
      </ContainerWidth>

      <div className="bg-[#16161C] w-full absolue bottom-0 left-0 right-0">
        <div className="flex flex-col md:flex-row items-center justify-between mx-auto max-w-[1280px] gap-y-5 py-4 md:py-10 md:p-6 text-white">
          <div className="flex items-center gap-6">
            <h2 className="font-krona">
              STONES <span className="text-green">HQ</span>
            </h2>
            <span>©{year} StonesHQ</span>
          </div>
          <div className="flex items-center gap-8 md:gap-6">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img src={s.icon} alt={`social-${i}`} className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;

const footerLinks = [
  {
    id: 1,
    links: [
      "Home",
      "About us",
      "Career",
      "Blogs",
      "Our Works",
      // "Privacy Policy",
    ],
  },
  {
    id: 2,
    links: [
      "Technical support",
      "Testing",
      "Development",
      "AWS/Azure",
      "Consulting",
      "Information Technology",
    ],
  },
  {
    id: 3,
    links: ["About us", "Testimonial", "Blogs"],
  },
];
