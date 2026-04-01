import React, { useState, useRef, useEffect } from "react";

const CareerNavList = ({ active, setActive }) => {
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabRef = useRef([]);
  const timeoutRef = useRef(null);

  const navlist = ["Details", "Requirements", "Responsibilities"];

  const updateIndicator = (fromIdx, toIdx) => {
    const fromEl = tabRef.current[fromIdx];
    const toEl = tabRef.current[toIdx];

    if (!fromEl || !toEl) return;

    const fromLeft = fromEl.offsetLeft;
    const fromRight = fromLeft + fromEl.offsetWidth;
    const toLeft = toEl.offsetLeft;
    const toRight = toLeft + toEl.offsetWidth;

    const left = Math.min(fromLeft, toLeft);
    const right = Math.max(fromRight, toRight);

    setIndicatorStyle({
      left,
      width: right - left,
    });

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIndicatorStyle({
        left: toLeft + toEl.offsetWidth * 0.2,
        width: toEl.offsetWidth * 0.6,
      });
    }, 150);
  };

  useEffect(() => {
    const currentEl = tabRef.current[active];
    if (currentEl) {
      setIndicatorStyle({
        left: currentEl.offsetLeft + currentEl.offsetWidth * 0.2,
        width: currentEl.offsetWidth * 0.6,
      });
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = (idx) => {
    if (idx !== active) {
      updateIndicator(active, idx);
      setActive(idx);
    }
  };

  return (
    <div
      style={{
        width: "100%",
        borderBottom: "2px solid #e0e0e0",
        padding: "0 16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          position: "relative",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            position: "absolute",
            bottom: 0,
            height: "4px",
            backgroundColor: "#454DFD",
            transition: "all 0.3s ease",
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
          }}
        />

        {navlist.map((nav, idx) => (
          <div
            key={idx}
            ref={(el) => (tabRef.current[idx] = el)}
            onClick={() => handleClick(idx)}
            className=" px-2 md:px-6 py-4 md:py-5 text-lg md:text-2xl"
            style={{
              cursor: "pointer",
              fontWeight: 600,
              textTransform: "none",
              color: active === idx ? "#454DFD" : "#000",
              position: "relative",
              transition: "color 0.3s ease",
            }}
          >
            {nav}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerNavList;
