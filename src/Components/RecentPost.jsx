import React, { useRef } from "react";
import ContainerWidth from "../Components/ContainerWidth";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import ReadMore from "../Components/ReadMore";
import { motion, useScroll, useTransform } from "framer-motion";
import Copy from "../Components/Copy";
import { blogs,  date } from "../data/blog";
import { Link } from "react-router-dom";

const RecentPost = () => {
  const scrollRef = useRef();
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress || [0], [0, 1], ["-20%", "20%"]);

  return (
    <div className="py-[6rem] ">
      <ContainerWidth>
        <section>
          <div className="">
            <SvgBoxBlue />
            <div className="mt-2">
              <Copy>
                <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch]  sm:leading-tight">
                  Read Recent Post
                </h2>
              </Copy>
            </div>
            <div className="mt-12" />
            {/* <Reveal> */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full ">
              {blogs?.slice(14, 17).map((b, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row items-center  h-auto sm:h-[248px]"
                  ref={scrollRef}
                >
                  <motion.img
                    src={b.image}
                    alt="blog image description"
                      className="w-full md:max-w-[18rem] h-full  object-cover"
                    // style={{ y }}
                  />
                  <motion.div
                    className="bg-[#F9F9FF] shadow-sm p-4 md:p-8 h-full flex flex-col w-full"
                    initial="initial"
                    whileHover="hovered"
                  >
                    <Copy>
                      <span className="text-black text-sm font-medium">
                        {date}
                      </span>
                    </Copy>
                    <Copy>
                      <h3 className="text-black text-[1.3rem] font-semibold mt-4">
                        {b.title}
                      </h3>
                    </Copy>
                    <div className="mt-5 " />
                    <Copy>
                      <Link to={`/blogs/${b.id}`}>
                        <ReadMore swapColor={"text-blue"} />
                      </Link>
                    </Copy>
                  </motion.div>
                </div>
              ))}
            </div>
            {/* </Reveal> */}
          </div>
        </section>
      </ContainerWidth>
    </div>
  );
};

export default RecentPost;
