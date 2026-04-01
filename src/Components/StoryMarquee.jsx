import React from "react";

const projects = [
  "/assets/Images/client4.png",
  "/assets/Images/client2-removebg-preview.png",
  "/assets/Images/client3-removebg-preview.png",
  "/assets/Images/sgt2.svg",
  "/assets/Images/frndr_logo_2.png",
  "/assets/Images/foodhybrid_logo.png",
  "/assets/Images/coopride_logo.png",
  "/assets/Images/betacare_logo.png",
  "/assets/Images/paylab_logo.png",
  "/assets/Images/hybridhotels_logo.png",
];
const StoryMarquee = () => {
  return (
    <div className="bg-[#FAFAFC] mt-20 p-6 overflow-hidden">
      <div
        className=" marquee2 fadeout overflow-hidden"
        style={{ "--numItems": 10 }}
      >
        <div className="flex marquee-track w-mx overflow-hidden">
          {projects.map((project, index) => (
            <div
              key={index}
              style={{ "--itemPosition": index + 1 }}
              className="marquee-item w-12 h-12"
            >
              <img
                src={project}
                alt={`Project ${index + 1}`}
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(42%) sepia(2%) saturate(485%) hue-rotate(175deg) brightness(99%) contrast(97%)",
                }}
                className="w-full h-full object-contain mix-blend-screen"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryMarquee;
