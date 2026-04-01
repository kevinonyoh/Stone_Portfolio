import React from "react";
import CountUp from "./CountUp";
import StatsBar from "./StatsBar";

const Stats = ({ grid = "grid-cols-2 sm:grid-cols-4" }) => {
  return (
    <ul className={`  grid ${grid} gap-4 sm:gap-12`}>
      {stats.map((s, idx) => (
        <li key={idx}>
          <CountUp
            from={0}
            to={s.digit}
            separator=","
            direction="up"
            duration={1}
            delay={0.2 * (s.id - 1)}
            className="text-black font-bold text-4xl"
          />
          <span className="text-black font-bold text-4xl ml-1">{s.suffix}</span>
          <div>
            <StatsBar className="my-2" />
          </div>
          <p className="text-[#000000] text-base text-nowrap capitalize font-normal">
            {s.label}
          </p>
        </li>
      ))}
    </ul>
  );
};

export default Stats;

const stats = [
  { id: 1, digit: 30, label: "Project Delivered", suffix: "+" },
  { id: 2, digit: 13, label: "Professional", suffix: "+" },
  { id: 3, digit: 35, label: "Happy Client", suffix: "+" },
  { id: 4, digit: 4, label: "Experience", suffix: "yrs" },
];
