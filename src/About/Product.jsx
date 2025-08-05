import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Product = () => {
  const services = [
    {
      icon: <i className="fas fa-vector-square"></i>,
      title: "Graphic Design",
      content: "Creating visually stunning designs for your brand identity.",
    },
    {
      icon: <i className="fas fa-desktop"></i>,
      title: "Web & Mobile Design",
      content:
        "Designing responsive and user-friendly web and mobile interfaces.",
    },
    {
      icon: <i className="fas fa-code"></i>,
      title: "Web Development",
      content: "Building robust and scalable web applications.",
    },
    {
      icon: <i className="fas fa-chart-line"></i>,
      title: "SEO Optimization",
      content: "Improving your website's visibility and search engine ranking.",
    },
  ];

  return (
    <section className="services relative bg-[#101214] text-white py-8 pb-20">
      <div className="container max-w-[1200px] mx-auto px-4">
        {/* Heading */}
        <div className="flex justify-center">
          <div className="w-full lg:w-8/12 md:w-10/12 text-center">
            <div className="sec-head mb-20">
              <h6 className="text-[#a4a7b1] text-lg uppercase tracking-widest mb-4">
                Best Features
              </h6>
              <h3 className="leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59]">
                We are a new digital product development agency
              </h3>
            </div>
          </div>
        </div>
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#101214] py-15 px-6 shadow-lg transition-transform duration-300 relative flex flex-col md:flex-row items-center border border-[#2A2C30] rounded-lg text-center md:text-left"
            >
              {/* Icon (Top in Mobile, Left in Desktop) with Mild Gradient */}
              <div
                className="relative flex items-center justify-center rounded-full 
              w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white 
              text-lg sm:text-xl md:text-2xl mb-4 md:mb-0 md:mr-6"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] opacity-10"></span>
                <span className="relative z-10">{service.icon}</span>
              </div>

              {/* Content */}
              <div>
                <h6 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-3">
                  {service.title}
                </h6>
                <p className="text-[#a4a7b1] text-sm sm:text-base">
                  {service.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
