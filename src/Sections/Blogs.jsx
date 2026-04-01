import React from "react";
import ContainerWidth from "../Components/ContainerWidth";
import Reveal from "../Components/Reveal";
import SvgBoxBlue from "../Components/SvgBoxBlue";
import ReadMore from "../Components/ReadMore";
import { motion } from "framer-motion";
import Copy from "../Components/Copy";
import { blogs, date } from "../data/blog";
import { Link } from "react-router-dom";

const Blogs = () => {
  return (
    <div className="bg-light_teal py-10 md:py-[6rem] mt-10 md:mt-20">
      <ContainerWidth>
        <section>
          <div className="">
            <SvgBoxBlue />
            <div className="mt-2">
              <Copy>
                <h2 className=" text-3xl sm:text-5xl font-bold text-black max-w-[25ch] leading-snug sm:leading-tight">
                  Read our latest blogs & news.
                </h2>
              </Copy>
            </div>
            <div className="mt-6 md:mt-12" />
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full ">
                {blogs?.slice(14, 17).map((b, idx) => (
                  <div
                    key={idx}
                    className="flex  flex-col sm:flex-row items-center "
                  >
                    <img
                      src={b.image}
                      alt="blog image description"
                      className="w-full md:max-w-[18rem] h-full  object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <motion.div
                      className="bg-white p-4 md:p-8 h-full  flex flex-col w-full"
                      initial="initial"
                      whileHover="hovered"
                    >
                      <Reveal>
                        <span className="text-black text-xs font-medium  ">
                          {date}
                        </span>
                      </Reveal>
                      {/* <Copy> */}
                        <h3 className="text-black text-[1.3rem] font-semibold mt-4 w-full">
                          {b.title}
                        </h3>
                      {/* </Copy> */}
                      <div className="mt-5 " />

                      <Link to={`/blogs/${b.id}`}>
                        <Copy>
                          <ReadMore swapColor={"text-blue"} />
                        </Copy>
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </ContainerWidth>
    </div>
  );
};

export default Blogs;

/*
*Blog Categories*

* *Trending Post* – 1 article
* *Recent Posts*– 3 articles
* *All Posts* – (Same as recent, but includes all posts with “Read More” feature)



*Trending Post*

# *Title:* “AI-Powered Workflows: How Automation is Redefining Tech Agencies in 2025”

*Snippet:*
In 2025, automation isn’t just about speed, it’s about intelligence. From AI-driven project management to smart customer support, tech agencies are leveraging automation to work smarter, not harder. Discover how AI is cutting project turnaround times by 40% and reshaping client experiences.

👉 *Read More*

*Full (Comprehensive Read):*
Artificial Intelligence has become the beating heart of modern tech agencies. Automation now extends beyond repetitive tasks it enables data-driven decision-making and predictive insights.
Agencies are integrating tools like *Chatgpt Ai, Notion AI, and Zapier AI* to coordinate everything from content creation to analytics reporting.
What makes this shift revolutionary isn’t just the tech itself but how it transforms agency culture — freeing human teams to focus on creativity and innovation.
In 2025 and beyond, the most successful agencies won’t be those with the biggest teams, but those with the smartest workflows.



*Recent Posts*
 
*1️⃣ Title:* “The Rise of African Tech Talent: Why Global Brands Are Paying Attention”

*Snippet:*
Africa’s tech scene is booming — from Lagos to Nairobi, startups are scaling faster than ever. Here’s why big brands are partnering with African developers and what this means for the future of tech outsourcing.

👉 *Read More*

*Full Read:*
zz



*2️⃣ Title:* “From Idea to Launch: How Agile Development Speeds Up Product Success”

*Snippet:*
In fast-moving tech environments, speed is everything. Agile isn’t just a buzzword — it’s the framework powering rapid innovation and reducing product failure rates.

👉 *Read More*

*Full Read:*
\



*3️⃣ Title:** “Why Every Tech Brand Needs a Strong Visual Identity in 2025”

*Snippet:*
It’s not enough to have a great product — your visuals need to communicate your value instantly. See how strong brand design is shaping customer trust and engagement in the tech world.

👉 *Read More*

*Full Read:*
A powerful visual identity helps brands stand out in crowded markets.
Tech agencies are now merging design psychology with UI/UX trends to create consistent, emotionally engaging experiences.
From logos to app dashboards, design now plays a strategic role in storytelling.
In 2025, the best tech brands aren’t just functional, they’re unforgettable.
*/
