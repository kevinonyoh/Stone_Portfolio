import React, { useState } from "react";
import WorksNav from "./WorksNav";
import ContainerWidth from "./ContainerWidth";
import WorksNavDetails from "./WorksNavDetails";
import VibeEffect from "./VibeEffect";

const tabs = [
  "All",
  "UI/UX Design",
  "Web Development",
  "Mobile App Development",
];

const AboutWorks = () => {
  const [selected, setSelected] = useState(tabs[0]);

  return (
      <div id="works" className=" ">
        <ContainerWidth>
          <div className="w-full max-w-[63rem] mx-auto ">
            <WorksNav
              setSelected={setSelected}
              selected={selected}
              tabs={tabs}
            />
            <WorksNavDetails selected={selected} tabs={tabs} />
          </div>
        </ContainerWidth>
      </div>
  );
};

export default AboutWorks;
