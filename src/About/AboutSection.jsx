import React from "react";

const AboutSection = () => {
  return (
    <section className="bg-[#111215] text-white py-16">
      <div className="container  max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image Section */}
          <div className="overflow-hidden rounded-lg">
            <img
              src="https://vie-nextjs.themescamp.com/img/min-area.jpg"
              alt="About us"
              className="w-full h-auto object-cover transform scale-110 transition-transform duration-1000 ease-in-out hover:scale-100"
            />
          </div>

          {/* Right Content Section */}
          <div>
            <h4 className="leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold  text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] mb-4 inline-block">
              About us.
            </h4>
            <p className="text-gray-400  mb-6">
              Our creative Ad agency is ranked among the finest in the US. We
              cultivate smart ideas for start-ups and seasoned players.
            </p>
            <ul className="space-y-6">
              {[
                {
                  id: 1,
                  title: "Our Mission",
                  text: "Luctus massa ipsum at tempus eleifend congue lectus bibendum.",
                },
                {
                  id: 2,
                  title: "Our Goals",
                  text: "Luctus massa ipsum at tempus eleifend congue lectus bibendum.",
                },
                {
                  id: 3,
                  title: "Why Us?",
                  text: "Luctus massa ipsum at tempus eleifend congue lectus bibendum.",
                },
              ].map((item, index) => (
                <li key={item.id} className=" p-4  ">
                  <h6 className="text-lg font-semibold flex items-center">
                    <span className="text-[#12c2e9] text-sm font-bold  rounded-full border border-[#12c2e9] w-7 h-7 flex items-center justify-center mr-4">
                      {item.id}
                    </span>{" "}
                    {item.title}
                  </h6>
                  <p className="text-gray-400 mt-2">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
