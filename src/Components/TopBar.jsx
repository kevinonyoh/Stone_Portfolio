import React from "react";
import { motion } from "framer-motion";
import MenuButton from "./MenuButton";
import { Link, useLocation } from "react-router-dom";

const navlist = [
  "home",
  "about us",
  "our work",
  "services",
  "career",
  "blogs",
  "contact us",
];

const containerVariants = {
  open: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  closed: { opacity: 0, y: -30 },
  open: { opacity: 1, y: 0 },
};

const borderVariants = {
  closed: { scaleX: 0, opacity: 0 },
  open: { scaleX: 1, opacity: 1 },
};

// Convert nav text → URL slug
const toSlug = (label) =>
  label === "home" ? "/" : "/" + label.toLowerCase().replace(/\s+/g, "_");

const TopBar = ({ setOpenSidebar, openSidebar }) => {
  const location = useLocation();

  return (
    <motion.div
      className="bg-[#16161C] backdrop-blur-md fixed w-full top-0 right-0 bottom-0 h-screen p-4 z-10"
      animate={openSidebar ? "open" : "closed"}
      initial="closed"
      variants={{
        open: { y: 0 },
        closed: { y: "-100%" },
      }}
      transition={{ ease: "easeInOut", duration: 0.4 }}
    >
      <div className="text-right">
        <MenuButton setOpenSidebar={setOpenSidebar} openSidebar={openSidebar} />

        <motion.ul
          className="flex flex-col gap-4 text-left"
          variants={containerVariants}
        >
          {navlist.map((label, index) => {
            const url = toSlug(label);

            const isActive =
              url === "/"
                ? location.pathname === "/" 
                : location.pathname.includes(url);

            return (
              <li key={index} className="flex flex-col">
                <Link to={url} onClick={() => setOpenSidebar(false)}>
                  <motion.span
                    variants={itemVariants}
                    className={`text-2xl uppercase ml-4 transition-colors ${
                      isActive
                        ? "text-green"
                        : "text-[#878787] hover:text-white"
                    }`}
                  >
                    {label}
                  </motion.span>
                </Link>

                {index !== navlist.length - 1 && (
                  <motion.div
                    className="border-b border-[#5b5b5c] origin-left"
                    variants={borderVariants}
                    transition={{ duration: 0.4 }}
                  />
                )}
              </li>
            );
          })}
        </motion.ul>
      </div>
    </motion.div>
  );
};

export default TopBar;
