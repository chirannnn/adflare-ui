import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./home.css";
import { useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const Slider = () => {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      const swiperInstance = swiperRef.current.swiper;
    }
  }, []);

  return (
    <header className="slider fixed-slider text-center h-screen w-full relative">
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: ".custom-swiper-next",
          prevEl: ".custom-swiper-prev",
        }}
        speed={1000}
        pagination={{
          el: ".custom-pagination",
          type: "fraction",
        }}
        autoplay={{ delay: 4000 }}
        loop={true}
        className="parallax-slider h-full relative"
      >
        <button className="custom-swiper-prev absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 border text-white border-gray-300 rounded-full flex items-center justify-center transition-all duration-300 hover:border-gray-400 z-10">
          ❮
        </button>
        <button className="custom-swiper-next absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 border text-white border-gray-300 rounded-full flex items-center justify-center transition-all duration-300 hover:border-gray-400 z-10">
          ❯
        </button>
        <SwiperSlide>
          <div
            className="bg-img valign h-full w-full bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://vie-nextjs.themescamp.com/img/slid/02.jpg')",
            }}
            data-overlay-dark="6"
          >
            <div className="container text-center max-w-[80%] mx-auto">
              <div className="caption center text-white">
                <h1 className="color-font inline-block">Original Solutions</h1>
                <p>
                  If you need to redesign your new project, new visual strategy,
                  ux structure or you do have some <br /> cool ideas for
                  collaboration.
                </p>
                <a href="#" className="butn bord curve mt-30">
                  <span>Look More</span>
                </a>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="bg-img valign h-full w-full bg-cover bg-center flex items-center justify-center "
            style={{
              backgroundImage:
                "url('https://vie-nextjs.themescamp.com/img/slid/03.jpg')",
            }}
            data-overlay-dark="6"
          >
            <div className="container text-center max-w-[80%] mx-auto">
              <div className="caption center text-white">
                <h1 className="color-font inline-block">
                  Digital Design <br /> Awards
                </h1>
                <p>
                  If you need to redesign your new project, new visual strategy,
                  ux structure or you do have some <br /> cool ideas for
                  collaboration.
                </p>
                <a href="#" className="butn bord curve mt-30">
                  <span>Look More</span>
                </a>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="bg-img valign h-full w-full bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://vie-nextjs.themescamp.com/img/slid/01.jpg')",
            }}
            data-overlay-dark="6"
          >
            <div className="container text-center max-w-[80%] mx-auto">
              <div className=" caption center text-white inline-block">
                <h1 className="color-font">
                  Business value <br /> through digital <br /> products
                </h1>
                <a href="#" className="butn bord curve mt-30">
                  <span>Look More</span>
                </a>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <div className="custom-pagination"></div>

      <div className="social-icons absolute bottom-4 left-4 z-50">
        <a href="#" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faFacebook} className="social-icon" />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faTwitter} className="social-icon" />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faInstagram} className="social-icon" />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faLinkedin} className="social-icon" />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faYoutube} className="social-icon" />
        </a>
      </div>
    </header>
  );
};

export default Slider;
