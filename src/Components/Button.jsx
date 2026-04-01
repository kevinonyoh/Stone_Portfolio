import { motion } from "framer-motion";

const Button = ({ children,background, className = "", ...props }) => {
  return (
    <motion.button
      className={`px-6 md:px-12 py-4 md:py-5 ${background || "bg-[#074BEE]"} text-white flex items-center justify-center gap-4 relative ${className}`}
      whileHover="hover"
      initial="initial"
      {...props}
    >
      <motion.div
        className="flex items-center justify-center "
        variants={{
          initial: { x: 0 },
          hover: { x: 0 },
        }}
      >
        <img
          src={"/assets/Images/shapes.svg"}
          alt="shapes"
          className="absolute top-0 left-0"
        />
        <motion.span
          variants={{
            initial: { x: 0, opacity: 1 },
            hover: { x: -10, opacity: 1 },
          }}
          transition={{ ease: "easeInOut", duration: 0.4 }}
        >
          {children}
        </motion.span>

        <motion.img
          src={"/assets/Images/icon3.svg"}
          alt="Arrow right icon"
          className="w-5 h-5 filter invert brightness-0"
          variants={{
            initial: { x: -20, opacity: 0, width: 0 },
            hover: { x: 0, opacity: 1, width: "1rem" },
          }}
          transition={{
            ease: [0.25, 0.46, 0.45, 0.94],
            duration: 0.5,
          }}
        />
      </motion.div>
    </motion.button>
  );
};

export default Button;
