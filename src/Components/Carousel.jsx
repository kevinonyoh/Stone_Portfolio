import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import MissionBar from "./MissionBar";

const DEFAULT_ITEMS = [
  {
    id: 1,
    icon: "/assets/Images/client1.jpeg",
    description:
      "StonesHQ has proven to be dependent when it comes to complex projects and they worked with my team in an understanding manner through each step of the way.",
      name: "Engr. Gbenga eyiolawi.",
    position: " Co Founder of Visarocraft.",
  },
  {
    id: 2,
    icon: "/assets/Images/client.jpeg",
    description:
      "StonesHQ demonstrated a high level of professionalism in handling my projects with a respect for timeline and project specification. I'm happy to recommend them.",
    name: "Prince Adenola Adegbesan",
    position: "Founder IKONETU",
  },
  // {
  //   id: 3,
  //   icon: "/assets/Images/customer3.webp",
  //   description:
  //     "StonesHQ has been a wonderful partner to work with. I have been a customer now for the past few months now and I have had nothing but positive experiences!",
  //   name: "Emily Davis",
  //   position: "Software Engineer, StonesHQ",
  // },
];

const DRAG_BUFFER = 0;
const VELOCITY_THRESHOLD = 500;
const GAP = 16;
const SPRING_OPTIONS = { type: "spring", stiffness: 300, damping: 30 };

export default function Carousel({
  items = DEFAULT_ITEMS,
  baseWidth = 300,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
  round = false,
}) {
  useEffect(() => {}, []);
  const containerPadding = 16;
  const itemWidth = baseWidth - containerPadding * 2;
  const trackItemOffset = itemWidth + GAP;

  const carouselItems = loop ? [...items, items[0]] : items;
  const [currentIndex, setCurrentIndex] = useState(0);
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const containerRef = useRef(null);
  useEffect(() => {
    if (pauseOnHover && containerRef.current) {
      const container = containerRef.current;
      const handleMouseEnter = () => setIsHovered(true);
      const handleMouseLeave = () => setIsHovered(false);
      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);
      return () => {
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [pauseOnHover]);

  useEffect(() => {
    if (autoplay && (!pauseOnHover || !isHovered)) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev === items.length - 1 && loop) {
            return prev + 1;
          }
          if (prev === carouselItems.length - 1) {
            return loop ? 0 : prev;
          }
          return prev + 1;
        });
      }, autoplayDelay);
      return () => clearInterval(timer);
    }
  }, [
    autoplay,
    autoplayDelay,
    isHovered,
    loop,
    items.length,
    carouselItems.length,
    pauseOnHover,
  ]);

  const effectiveTransition = isResetting ? { duration: 0 } : SPRING_OPTIONS;

  const handleAnimationComplete = () => {
    if (loop && currentIndex === carouselItems.length - 1) {
      setIsResetting(true);
      x.set(0);
      setCurrentIndex(0);
      setTimeout(() => setIsResetting(false), 50);
    }
  };

  const handleDragEnd = (_, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset < -DRAG_BUFFER || velocity < -VELOCITY_THRESHOLD) {
      if (loop && currentIndex === items.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex((prev) => Math.min(prev + 1, carouselItems.length - 1));
      }
    } else if (offset > DRAG_BUFFER || velocity > VELOCITY_THRESHOLD) {
      if (loop && currentIndex === 0) {
        setCurrentIndex(items.length - 1);
      } else {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  const dragProps = loop
    ? {}
    : {
        dragConstraints: {
          left: -trackItemOffset * (carouselItems.length - 1),
          right: 0,
        },
      };

  return (
      <>
           <div className="rotate-90 absoute left-0 top-0 w-full h-full">
                <MissionBar />
              </div>
      <div
        ref={containerRef}
        className={`carousel-container  bg-white ${round ? "round" : ""}`}
        style={{
          width: `${baseWidth}px`,
          ...(round && { height: `${100}%`, borderRadius: "50%" }),
        }}
      >
        <motion.div
          className="carousel-track "
          drag="x"
          {...dragProps}
          style={{
            width: itemWidth,
            gap: `${GAP}px`,
            perspective: 1000,
            perspectiveOrigin: `${
              currentIndex * trackItemOffset + itemWidth / 2
            }px 50%`,
            x,
          }}
          onDragEnd={handleDragEnd}
          animate={{ x: -(currentIndex * trackItemOffset) }}
          transition={effectiveTransition}
          onAnimationComplete={handleAnimationComplete}
        >
          {carouselItems.map((item, index) => {
            const range = [
              -(index + 1) * trackItemOffset,
              -index * trackItemOffset,
              -(index - 1) * trackItemOffset,
            ];
            const outputRange = [90, 0, -90];
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const rotateY = useTransform(x, range, outputRange, {
              clamp: false,
            });
            return (
              <motion.div
                key={index}
                className={`carousel-item ${round ? "round" : ""}`}
                style={{
                  width: itemWidth,
                  height: round ? itemWidth : "100%",
                  rotateY: rotateY,
                  ...(round && { borderRadius: "50%" }),
                }}
                transition={effectiveTransition}
              >
                <div
                  className={`carousel-item-header ${round ? "round" : ""}`}
                ></div>
                <div className="carousel-item-content">
                  <p className=" font-semibold text-2xl text-black">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-5 px-5">
                  <img src={item.icon} alt="" className="w-10 h-10 rounded-full flex-shrink-0 object-cover object-center" />
                  <div className=" flex flex-col">
                    <p className="text-black font-semibold captitalize text-base">
                      {item.name}
                    </p>
                    <span className="font-medium text-black text-sm">
                      {item.position}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className={`carousel-indicators-container ${round ? "round" : ""}`}>
        <div className="carousel-indicators">
          {items.map((_, index) => (
            <motion.div
              key={index}
              className={`carousel-indicator ${
                currentIndex % items.length === index ? "active" : "inactive"
              }`}
              animate={{
                scale: currentIndex % items.length === index ? 1.2 : 1,
              }}
              onClick={() => setCurrentIndex(index)}
              transition={{ duration: 0.15 }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
