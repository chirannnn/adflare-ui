import React, { useEffect, useState, useRef } from "react";
import { Smile, Briefcase, Trophy } from "lucide-react";
import { motion, useAnimation } from "framer-motion";

const FunFact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const controls = useAnimation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          controls.start({ opacity: 1, y: 0 });
        } else {
          setIsVisible(false); // Reset when out of view
          controls.start({ opacity: 0, y: 50 });
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [controls]);

  // Animated Counter with Reset on Scroll Out
  const CountUp = ({ target }) => {
    const [count, setCount] = useState(0);
    const intervalRef = useRef(null);

    useEffect(() => {
      if (isVisible) {
        let start = 0;
        const duration = 2000;
        const step = Math.max(1, Math.floor(target / (duration / 16)));

        intervalRef.current = setInterval(() => {
          start += step;
          if (start >= target) {
            setCount(target);
            clearInterval(intervalRef.current);
          } else {
            setCount(start);
          }
        }, 16);
      } else {
        setCount(0); // Reset count when out of view
        clearInterval(intervalRef.current);
      }

      return () => clearInterval(intervalRef.current);
    }, [isVisible, target]);

    return <span>{count.toLocaleString()}</span>;
  };

  return (
    <section
      ref={ref}
      className="services relative bg-[#101214] text-white py-8"
    >
      <div className="container max-w-[1200px] mx-auto px-4">
        {/* Heading */}
        <div className="flex justify-center">
          <div className="w-full lg:w-8/12 md:w-10/12 text-center">
            <div className="sec-head">
              <h6 className="text-[#a4a7b1] text-lg uppercase tracking-widest mb-4">
                FUN FACTS
              </h6>

              {/* Animated Title */}
              <motion.h3
                initial={{ opacity: 0, x: "-100%" }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59]"
              >
                Pleasure in the job puts perfection in the work.
              </motion.h3>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            {
              icon: <Smile size={70} strokeWidth={1.3} />,
              title: 2400,
              content: "People who are committed to their management tasks.",
            },
            {
              icon: <Briefcase size={70} strokeWidth={0.8} />,
              title: 133,
              content: "Signed projects that have been confirmed complete!",
            },
            {
              icon: <Trophy size={70} strokeWidth={0.8} />,
              title: 46,
              content: "International awards and cups for design projects.",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-[#101214] py-20 px-8 text-center shadow-lg transition-transform duration-300 relative flex flex-col items-center"
            >
              <div className="relative w-20 h-20 flex items-center justify-center text-white mb-6">
                <span className="relative z-10 text-[50px]">
                  {feature.icon}
                </span>
              </div>

              {/* Animated Counter */}
              <p className="text-[40px] font-extralight mb-4">
                <CountUp target={feature.title} />
              </p>

              <p className="text-[#a4a7b1]">{feature.content}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FunFact;
