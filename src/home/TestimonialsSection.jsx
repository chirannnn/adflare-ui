import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { FaPlay } from "react-icons/fa";

const testimonials = [
  {
    img: "https://vie-nextjs.themescamp.com/img/clients/2.jpg",
    name: "Alex Regelman",
    position: "Co-founder, Colabrio",
    text: "Nulla metus metus ullamcorper vel tincidunt sed euismod nibh volutpat velit className aptent taciti sociosqu ad litora.",
  },
  {
    img: "https://vie-nextjs.themescamp.com/img/clients/1.jpg",
    name: "Alex Regelman",
    position: "Co-founder, Colabrio",
    text: "Nulla metus metus ullamcorper vel tincidunt sed euismod nibh volutpat velit className aptent taciti sociosqu ad litora.",
  },
  {
    img: "https://vie-nextjs.themescamp.com/img/clients/3.jpg",
    name: "Alex Regelman",
    position: "Co-founder, Colabrio",
    text: "Nulla metus metus ullamcorper vel tincidunt sed euismod nibh volutpat velit className aptent taciti sociosqu ad litora.",
  },
];

const TestimonialsSection = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-15"
      style={{
        backgroundImage:
          "url('https://vie-nextjs.themescamp.com/img/bg-vid.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 container max-w-[1200px] px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <span className="text-lg font-light uppercase tracking-wider text-gray-300 mb-4 inline-block">
              Watch Video
            </span>
            <div className="mt-6 flex justify-center lg:justify-start">
              <button className="group relative w-20 h-20 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 shadow-lg">
                <FaPlay className="text-lg transform group-hover:scale-110 transition-transform duration-300" />
                {/* Animated Ring Effect */}
                <div className="absolute inset-0 rounded-full border-2 border-white/20 opacity-0 group-hover:opacity-100 group-hover:animate-ping-slow transition-opacity duration-300"></div>
              </button>
            </div>
          </motion.div>

          {/* Testimonials Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="bg-black shadow-lg border-6 border-sky-500"
            style={{
              borderImage:
                "linear-gradient(to right, #12c2e9, #c471ed, #f64f59) 1",
              borderImageSlice: 1,
              padding: "80px 30px", // Maintained padding
              // removed marginBottom
            }}
          >
            <div className="container mx-auto max-w-7xl">
              <h6 className="text-gray-400 uppercase tracking-widest text-sm text-center lg:text-left">
                Our Clients
              </h6>
              <h4 className="text-2xl text-white font-semibold mb-6 text-center lg:text-left">
                What Our Clients Say
              </h4>

              <Swiper modules={[Pagination]} loop={true} className="mt-6">
                {testimonials.map((item, index) => (
                  <SwiperSlide
                    key={index}
                    className="text-white p-6 rounded-lg"
                  >
                    <p className="text-lg leading-relaxed text-gray-300 italic text-center ">
                      "{item.text}"
                    </p>
                    <div className="flex flex-wrap justify-center lg:justify-start items-center mt-15 ">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-15 h-15 rounded-full object-cover border-2 border-gray-600"
                      />
                      <div className="ml-4 text-center lg:text-left">
                        <h6 className="text-lg font-semibold">{item.name}</h6>
                        <span className="text-gray-400 text-sm">
                          {item.position}
                        </span>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
