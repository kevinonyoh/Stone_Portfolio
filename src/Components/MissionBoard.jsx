import React from "react";
import SvgBoxBlue from "./SvgBoxBlue";
import MissionBar from "./MissionBar";

const MissionBoard = () => {
  return (
    <>
      <SvgBoxBlue />
      <ul className="grid grid-rows-3 gap-4 w-full ">
        {details.map((d) => (
          <li
            key={d.id}
            className="bg-white shadow-sm p-6 flex items-start gap-4"
          >
            <div className="p-4 rounded-full flex items-center justify-center bg-red-100">
              <img
                src={d.icon}
                alt={`${d.icon} icon`}
                width={30}
                className="aspect-auto"
              />
            </div>
            <div>
              {/* <Copy> */}
                <h3 className="font-semibold text-base">{d.title}</h3>
              {/* </Copy> */}
              {/* <Copy> */}
                <p className="text-sm font-medium text-p_black mt-3">
                  {d.details}
                </p>
              {/* </Copy> */}
            </div>
          </li>
        ))}
      </ul>
      <MissionBar />
    </>
  );
};

export default MissionBoard;

const details = [
  {
    id: 1,
    icon: "/assets/Images/shuttle 1.svg",
    title: "On Time Delivery",
    details:
      "We ensure every project is completed and delivered promplty, without compromising on the quality. Deadlines are our priority",
  },
  {
    id: 2,
    icon: "/assets/Images/settings 1.svg",
    title: "Best  Quality",
    details:
      "Our team is committed to delivering top-notch services and products that meet with international standards and exceed client expectations.",
  },
  {
    id: 3,
    icon: "/assets/Images/stones_support.svg",
    title: "Assist",
    details:
      "We provide reliable customer support to guide you every step of you way to ensuring a smooth and hassel-free experience"
  },
];
