import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Footer = () => {
  return (
    <footer className="bg-[#18191D] text-gray-300 py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Contact Section */}
          <div>
            <h5 className="text-xl font-semibold text-white mb-6 pb-2 border-b-1 border-gray-500 uppercase tracking-wide">
              Contact Us
            </h5>
            <ul className="space-y-6">
              {[
                {
                  icon: "fa-map-marker-alt",
                  title: "Official Address",
                  text: "504 JosierSt, Adayar, Chennai-600000",
                },
                {
                  icon: "fa-envelope",
                  title: "Email Us",
                  text: "support@gmail.com",
                },
                {
                  icon: "fa-phone-alt",
                  title: "Call Us",
                  text: "+87986451666",
                },
              ].map((item, index) => (
                <li key={index} className="flex items-start space-x-4  pb-4">
                  <div className="relative w-12 h-12 flex items-center justify-center rounded-full shadow-md text-white">
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] opacity-20"></span>
                    <i className={`fas ${item.icon} relative`}></i>
                  </div>
                  <div>
                    <h6 className="font-semibold text-gray-300 text-lg">
                      {item.title}
                    </h6>
                    <p className="text-sm text-gray-400">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent News Section */}
          <div>
            <h5 className="text-xl font-semibold text-white mb-6 pb-2 border-b-1 border-gray-500 uppercase tracking-wide">
              Recent News
            </h5>
            <ul className="space-y-6">
              {[
                {
                  img: "https://vie-nextjs.themescamp.com/img/blog/1.jpg",
                  title:
                    "The Start-Up Ultimate Guide to Make Your WordPress Journal.",
                  date: "14 Sep 2023",
                },
                {
                  img: "https://vie-nextjs.themescamp.com/img/blog/2.jpg",
                  title:
                    "The Start-Up Ultimate Guide to Make Your WordPress Journal.",
                  date: "14 Sep 2023",
                },
              ].map((news, index) => (
                <li
                  key={index}
                  className="flex space-x-5 items-center rounded-xl shadow-md transition-transform "
                >
                  <a href="#" className="w-28 h-20  overflow-hidden shadow-md">
                    <img
                      src={news.img}
                      alt={`Blog ${index + 1}`}
                      className="w-full h-full object-cover "
                    />
                  </a>
                  <div className="flex-1">
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-grey  font-medium leading-snug"
                      data-cursor-pointer
                    >
                      {news.title}
                    </a>
                    <span className="block text-xs text-[#12c2e9] mt-1">
                      {news.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo & Social Media Section */}
          <div className="text-center md:text-left space-y-6">
            <h1 className="text-3xl text-white font-semibold">AdFlare</h1>
            <div className="flex justify-center md:justify-start space-x-3">
              {[
                "facebook-f",
                "x-twitter",
                "tiktok",
                "instagram",
                "youtube",
              ].map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 transition-colors"
                  data-cursor-pointer
                >
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
            <p className="text-xs text-gray-500">
              © 2025, AdFlare Template. Made with passion by{" "}
              <a
                href="https://adsyzygy.in/"
                className="text-gray-400 hover:text-white"
                data-cursor-pointer
              >
                ADSYZYGY
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E293B] via-[#2D3748] to-[#1E293B] opacity-5 blur-2xl"></div>
    </footer>
  );
};

export default Footer;
