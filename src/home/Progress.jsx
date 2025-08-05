import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

const skills = [
  { title: "Consulting", category: "Project", percentage: 90 },
  { title: "Development", category: "App", percentage: 75 },
  { title: "Marketing", category: "Strategy", percentage: 85 },
];

const CircularProgress = ({ percentage, inView }) => {
  const radius = 55;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
      <circle
        strokeWidth="3"
        stroke="#374151"
        fill="transparent"
        r={radius}
        cx="60"
        cy="60"
      />
      <circle
        strokeWidth="3"
        stroke="#7fffd4"
        fill="transparent"
        r={radius}
        cx="60"
        cy="60"
        strokeDasharray={circumference}
        strokeDashoffset={
          inView
            ? circumference - (percentage / 100) * circumference
            : circumference
        }
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.5s ease-in-out" }}
      />
      <text
        x="60"
        y="60"
        fill="#e5e7eb"
        fontSize="20"
        fontWeight="600"
        textAnchor="middle"
        dy=".35em"
      >
        {percentage}%
      </text>
    </svg>
  );
};

const SkillsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (inView) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [inView]);

  return (
    <section ref={ref} className="py-20 bg-[#101214] text-white">
      <div className="container max-w-[1200px] mx-auto">
        {/* Heading */}
        <div className="flex justify-center text-center mb-10">
          <div className="w-full lg:w-8/12 md:w-10/12">
            <h6 className="text-[#a4a7b1] text-lg uppercase tracking-widest mb-4">
              OUR SKILLS
            </h6>
            <h3 className="leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59]">
              Driving Success with Expertise
            </h3>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#101214] py-16 px-8 text-center shadow-lg relative flex flex-col items-center"
            >
              <CircularProgress
                percentage={skill.percentage}
                inView={isVisible}
              />
              <div className="mt-6">
                <span className="block uppercase text-sm font-medium text-gray-400 mb-1">
                  {skill.category}
                </span>
                <h6 className="text-1xl font-semibold text-white">
                  {skill.title}
                </h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
