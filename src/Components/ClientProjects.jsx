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

const ClientProjects = () => {
  return (
    <div className="flex items-center w-full gap-10 mt-16 md:mt-10 pb-10">
      <div className="hidden md:inline-block">
        <span className="text-xs text-[#919193] font-normal">Our Clients</span>
        <h3 className="text-white text-lg font-medium text-nowrap">
          We've Worked with
        </h3>
      </div>

      <div className="marquee fadeout" style={{ "--numItems": 11 }}>
        <div className="flex marquee-track">
          {projects.map((project, index) => (
            <div
              key={index}
              style={{ "--itemPosition": index + 1 }}
              className="marquee-item flex items-center justify-center w-12 h-12 rounded-md"
            >
              <img
                src={project}
                alt={`Project ${index + 1}`}
                className="w-full h-full object-contain mix-blend-screen"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(42%) sepia(2%) saturate(485%) hue-rotate(175deg) brightness(99%) contrast(97%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientProjects;
