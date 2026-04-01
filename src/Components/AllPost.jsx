import React, { useRef } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import { blogs, dateBefore } from "../data/blog";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import ReadMore from "../Components/ReadMore";
import { motion, useScroll, useTransform } from "framer-motion";
import Copy from "../Components/Copy";
import { Avatar } from "@mui/material";
import { Link } from "react-router-dom";

const BlogCard = ({ b, ref }) => {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], 
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <div className="flex flex-col items-center">
      <motion.div className="w-full max-h-[16rem] h-full overflow-hidden">
        <motion.img
          //   style={{ y }}
          src={b.image}
          alt="blog image description"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <motion.div className=" bg-white p-0 md:p-8 h-full flex flex-col w-full">
        <Link to={`/blogs/${b.id}`}>
          <Copy start="top 90%">
            <h3 className="text-black text-xl md:text-2xl font-semibold mt-4">
              {b.title}
            </h3>
          </Copy>
        </Link>
        <Copy start="top 90%">
          <p className="text-p_black mt-4">{b.snippet}</p>
        </Copy>
        <div className="flex items-center gap-2">
          <Avatar src={b.profile} />
          <div className="my-6">
            <Copy start="top 90%">
              <h5 className="text-xl text-p_black">{b.name}</h5>
            </Copy>
            <Copy start="top 90%">
              <h6 className="text-sm text-p_black">{b.date}</h6>
            </Copy>
            <div className="mt-4" />
            <motion.div
              initial="initial"
              whileHover={"hovered"}
              className="max-w-fit"
            >
              <Link to={`/blogs/${b.id}`}>
                <ReadMore swapColor="text-blue" />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const AllPost = () => {
  const ref = useRef(null);

  return (
    <div className="bg-[#F9F9F9] py-10 md:py-[6rem]">
      <ContainerWidth>
        <section>
          <SvgBoxBlue />
          <div className="mt-2">
            <Copy>
              <h2 className="text-3xl sm:text-5xl font-bold text-black max-w-[25ch] sm:leading-tight">
                All Posts
              </h2>
            </Copy>
          </div>

          <div className="mt-12" />
          <div
            ref={ref}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 w-full"
          >
            {blogs?.slice(16, 21)?.map((b) => (
              <BlogCard key={b.id} b={b} ref={ref} />
            ))}
          </div>
        </section>
      </ContainerWidth>
    </div>
  );
};

export default AllPost;
