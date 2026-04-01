import React from "react";
import MissionBar from "./MissionBar";
import { cardDetails } from "../data/processData";

const ProcessCards = () => {
  return (
    <div className="grid grid-cols-3 gap-y-8">
      {cardDetails.map((d) => (
        <React.Fragment key={d.id}>
          <div className="flex items-center ">
            <div className="border border-[#2325362B] p-4 h-full w-full relative ">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full flex items-center justify-center bg-red-100 ">
                  <img
                    src={d.icon}
                    alt={`${d.icon} icon`}
                    width={34}
                    className="aspect-auto"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-base">{d.title}</h3>
                    <h3 className="text-2xl font-bold text-[#d5d5d9] text-right font-krona">
                      0{d.id}
                    </h3>
                  </div>
                  <p className="text-sm font-normal text-p_black ">
                    {d.details}
                  </p>
                </div>
              </div>
              {d.id === 1 && (
                <div className="absolute -bottom-0 left-0">
                  <MissionBar />
                </div>
              )}
              {d.id === 6 && (
                <div className="absolute -bottom-0 left-0">
                  <MissionBar />
                </div>
              )}
            </div>
            <div
              className={`${
                d.id === 3 || d.id === 6
                  ? "border-0"
                  : "border border-[#2325362B]"
              } border-dashed w-10`}
            />
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default ProcessCards;
