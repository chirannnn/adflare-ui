import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const slides = [
  {
    img: "https://vie-nextjs.themescamp.com/img/portfolio/metro/01.jpg",
    title: "Innovation & Excellence",
  },
  {
    img: "https://vie-nextjs.themescamp.com/img/portfolio/metro/02.jpg",
    title: "Elite Digital Strategy",
  },
  {
    img: "https://vie-nextjs.themescamp.com/img/portfolio/metro/03.jpg",
    title: "Luxury Branding",
  },
  {
    img: "https://vie-nextjs.themescamp.com/img/portfolio/metro/04.jpg",
    title: "Next-Gen Marketing",
  },
  {
    img: "https://vie-nextjs.themescamp.com/img/portfolio/metro/05.jpg",
    title: "Exclusive Growth",
  },
];

export default function Carousel() {
  return (
    <section className="luxury-carousel">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={2}
        autoplay={{ delay: 3500 }}
        breakpoints={{
          1024: { slidesPerView: 2 },
          768: { slidesPerView: 1.5 },
          480: { slidesPerView: 1 },
        }}
        className="swiper-container"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="swiper-slide carousel-padd">
            <div className="slide-wrapper ">
              <div
                className="slide-image"
                style={{ backgroundImage: `url(${slide.img})` }}
              ></div>
              <div className="slide-overlay">
                <h4 className="slide-title">{slide.title}</h4>
                <p className="slide-subtitle  text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59]">
                  PREMIUM STRATEGY
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
