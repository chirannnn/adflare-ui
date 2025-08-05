// src/components/ProgressCursor/useScrollProgress.js
import { useEffect } from "react";

const useScrollProgress = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      const strokeValue = 307.919 - (307.919 * scrollPercent) / 100;

      const progressPath = document.querySelector(".progress-circle path");
      if (progressPath) {
        progressPath.style.strokeDashoffset = strokeValue;
      }
    };

    const toggleVisibility = () => {
      const progressWrap = document.querySelector(".progress-wrap");
      if (window.scrollY > 100) {
        progressWrap.classList.add("show");
      } else {
        progressWrap.classList.remove("show");
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);
};

export default useScrollProgress;
