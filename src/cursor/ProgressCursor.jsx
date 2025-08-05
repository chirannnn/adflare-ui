import React, { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";
import "./cursors.css";

const ProgressCursor = () => {
  const [scroll, setScroll] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const isScrolling = useRef(false); // Track if smooth scroll is active

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.pageYOffset;
      const windowHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / windowHeight) * 307.919; // 307.919 is the circumference of the circle
      setScroll(progress);

      // Show the scroll progress only after scrolling down
      setIsVisible(scrollTop > 100);
    };

    const onScroll = () => {
      if (!isScrolling.current) {
        requestAnimationFrame(updateScrollProgress);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const duration = 500; // Duration of the smooth scroll in milliseconds
    const start = window.pageYOffset;
    const startTime = performance.now();

    const animateScroll = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1); // Progress from 0 to 1
      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1; // Easing function

      window.scrollTo(0, start - easeInOutCubic(progress) * start);

      // Update the stroke-dashoffset during the smooth scroll
      const scrollTop = window.pageYOffset;
      const windowHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progressOffset = (scrollTop / windowHeight) * 307.919;
      setScroll(progressOffset);

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        isScrolling.current = false; // Smooth scroll is complete
      }
    };

    isScrolling.current = true; // Start smooth scroll
    requestAnimationFrame(animateScroll);
  };

  return (
    <div
      className={`progress-wrap cursor-pointer fixed bottom-8 right-8 h-11 w-11 rounded-full z-50 flex items-center justify-center transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      data-cursor-pointer
      onClick={scrollToTop}
      aria-label="Scroll to top"
      role="button"
    >
      <svg className="progress-circle w-full h-full" viewBox="-1 -1 102 102">
        <path
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
          style={{
            strokeDasharray: "307.919, 307.919",
            strokeDashoffset: 307.919 - scroll,
          }}
        />
      </svg>
      <FontAwesomeIcon
        icon={faChevronUp}
        className="icon-center w-5 h-5 text-[#12c2e9]"
      />
    </div>
  );
};

export default ProgressCursor;
