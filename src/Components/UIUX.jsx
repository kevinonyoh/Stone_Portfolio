import React from "react";
import { uiuxWorks } from "../data/uisxWorks";

const UIUX = () => {
    /** */
  return (
    <ul className="space-y-10">
      {uiuxWorks.map((work) => (
        <li key={work.id}>
          <div >
            <img
              src={work.mainImage}
              alt={work.name}
           className="max-w-[1000px] max-h-[400px] w-full h-full mx-auto  object-contain object-center"
            />
          </div>
          <h2>{work.name}</h2>
        </li>
      ))}
    </ul>
  );
};

export default UIUX;
