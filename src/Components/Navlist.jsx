import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MenuButton from "./MenuButton";
import TopBar from "./TopBar";

const navlist = [
  "home",
  "about us",
  "our work",
  "services",
  "career",
  "blogs",
  "contact us",
];

const Navlist = () => {
  const location = useLocation();
  const [active, setActive] = React.useState(0);

  const [indicatorStyle, setIndicatorStyle] = React.useState({
    left: 0,
    width: 0,
  });

  const tabRef = React.useRef([]);
  const timeoutRef = React.useRef(null);
  const [openSidebar, setOpenSidebar] = useState(false);

  // Convert path → nav index using includes()
  const getIndexFromPath = (pathname) => {
    if (pathname === "/") return 0;

    const cleanedPath = pathname.replace("/", "").toLowerCase();

    return navlist.findIndex((item) =>
      cleanedPath.includes(item.replace(" ", "_"))
    );
  };

  // Animate indicator
  const updateIndicator = (fromIdx, toIdx) => {
    const fromEl = tabRef.current[fromIdx];
    const toEl = tabRef.current[toIdx];

    if (!toEl) return;

    const toLeft = toEl.offsetLeft;
    const toWidth = toEl.offsetWidth;

    setIndicatorStyle({ left: toLeft, width: toWidth });
  };

  // Sync with URL changes
  React.useEffect(() => {
    const idx = getIndexFromPath(location.pathname);
    if (idx !== -1) {
      updateIndicator(active, idx);
      setActive(idx);
    }
  }, [location.pathname]);

  // Initial indicator placement
  React.useEffect(() => {
    const currentEl = tabRef.current[active];
    if (currentEl) {
      setIndicatorStyle({
        left: currentEl.offsetLeft,
        width: currentEl.offsetWidth,
      });
    }
  }, []);

  const handleClick = (idx) => {
    setActive(idx);
  };

  return (
    <>
      <div className="flex items-center">
        <ul className="hidden lg:flex items-center gap-6 capitalize font-medium relative">
          {/* indicator */}
          <span
            className="absolute bg-green h-[.2rem] transition-all duration-300"
            style={{
              top: 0,
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />

          {navlist.map((nav, idx) => {
            const url = nav === "home" ? "/" : `/${nav.replace(" ", "_")}`;
            return (
              <div key={nav}>
                <Link to={url}>
                  <li
                    ref={(el) => (tabRef.current[idx] = el)}
                    onClick={() => handleClick(idx)}
                    className={`cursor-pointer ${
                      active === idx ? "opacity-100" : "opacity-65"
                    } text-white`}
                  >
                    {nav}
                  </li>
                </Link>
              </div>
            );
          })}
        </ul>

        {/* Mobile */}
        <div className="flex lg:hidden items-center justify-center">
          <MenuButton
            setOpenSidebar={setOpenSidebar}
            openSidebar={openSidebar}
          />
          <TopBar
            openSidebar={openSidebar}
            setOpenSidebar={setOpenSidebar}
          />
        </div>
      </div>
    </>
  );
};

export default Navlist;
