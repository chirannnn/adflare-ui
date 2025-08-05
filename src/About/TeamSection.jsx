import React, { useEffect, useState, useRef } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const TeamSection = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Stephanie Lawrence",
      role: "CEO, Colabrio Media",
      img: "https://vie-nextjs.themescamp.com/img/team/1.jpg",
    },
    {
      id: 2,
      name: "Alex Regelman",
      role: "CEO, Colabrio Media",
      img: "https://vie-nextjs.themescamp.com/img/team/2.jpg",
    },
    {
      id: 3,
      name: "Stacey Stamper",
      role: "CEO, Colabrio Media",
      img: "https://vie-nextjs.themescamp.com/img/team/3.jpg",
    },
    {
      id: 4,
      name: "Stephanie Lawrence",
      role: "CEO, Colabrio Media",
      img: "https://vie-nextjs.themescamp.com/img/team/4.jpg",
    },
  ];

  const [progressVisible, setProgressVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setProgressVisible(entries[0].isIntersecting);
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="team-crv py-16 bg-[#101214] text-white"
    >
      <div className="container max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (col-lg-5) */}
          <div className="lg:col-span-5">
            <div className="sub-title mb-6">
              <h6 className="text-white text-[15px] tracking-widest px-4 py-2 rounded-lg inline-block bg-gradient-to-r from-blue-500 to-pink-500">
                OUR STAFF
              </h6>
            </div>
            <h3 className="text-5xl font-semibold mb-6 leading-snug">
              We help to create visual strategies.
            </h3>
            <p className="text-[#a4a7b1] leading-relaxed">
              We are Vie. We create award-winning websites, remarkable brands
              and cutting-edge apps. Nullam imperdie.
            </p>

            {/* Skills Section */}
            <div className="mt-8">
              {[
                { label: "UI / UX DESIGN", percent: 90 },
                { label: "APPS DEVELOPMENT", percent: 80 },
              ].map((skill, index) => (
                <div key={index} className="mb-6 relative">
                  <h6 className="text-sm tracking-[1px]">{skill.label}</h6>
                  <div className="w-full bg-gray-700 h-2 rounded-full mt-2 relative">
                    {/* Progress Bar */}
                    <div
                      className="bg-gradient-to-r from-blue-400 to-pink-500 h-2 rounded-full transition-all duration-[1.5s] ease-in-out"
                      style={{
                        width: progressVisible ? `${skill.percent}%` : "0%",
                      }}
                    ></div>
                    {/* Tooltip */}
                    <div
                      className="absolute right-20 -top-8 bg-white/10 text-white text-xs font-semibold px-3 py-1 rounded-md"
                      data-value={`${skill.percent}%`}
                    >
                      {skill.percent}%{/* Triangle (Before Effect) */}
                      <div className="absolute right-2 bottom-[-4px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/10"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (col-lg-6 offset-lg-1) */}
          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-lg"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full rounded-lg transition duration-300 group-hover:brightness-75 group-hover:grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 flex flex-col justify-end pb-4 items-center transition duration-300">
                  <h6 className="text-white font-semibold">{member.name}</h6>
                  <p className="text-sm text-[#a4a7b1]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
