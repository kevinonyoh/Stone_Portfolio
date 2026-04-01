import React from "react";
import ContainerWidth from "./ContainerWidth";
import Navlist from "./Navlist";
import { useMotionValueEvent, useScroll, motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const Navbar = ({background}) => {
  const [isHovering, setIsHovering] = React.useState(false);
  const [isHidden, setIsHidden] = React.useState(false);
  const { scrollY } = useScroll();
  const latestYRef = React.useRef(0);
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const difference = latest - latestYRef.current;
    if (Math.abs(difference) > 50) {
      setIsHidden(difference > 0);
      latestYRef.current = latest;
    }
  });

  React.useEffect(() => {
    const handleScroll = () => {
      setIsHovering(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const bgClass =
    location.pathname === "/"
      ? isHovering
        ? "bg-blue backdrop-blur-md"
        : "bg-blue backdrop-blur-md"
      : "bg-blue backdrop-blur-md";

  return (
    <motion.div
      variants={{
        hidden: { y: "-100%" },
        visible: { y: 0 },
      }}
      animate={isHidden ? "hidden" : "visible"}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className={` flex items-center  fixed inset-x-0 top-0 h-14 xxs:h-20 leading-[5rem] z-[100] transition-all duration-300 ease-in-out ${
        window.innerWidth < 770 ? "bg-blue" : bgClass
      }`}
    >
      <ContainerWidth>
        <motion.nav
          onHoverStart={() => setIsHovering(true)}
          onHoverEnd={() => setIsHovering(false)}
          className={`w-full flex items-center justify-between px-0 md:px-10 xl:px-20 xxl:px-0 ${background}`}
        >
          <img src={"/assets/Images/stonesI.png"} alt="STONES logo" className="w-36" />
          <Navlist />
        </motion.nav>
      </ContainerWidth>
    </motion.div>
  );
};

export default Navbar;
