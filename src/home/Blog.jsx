import React from "react";
import { motion } from "framer-motion";

const BlogSection = () => {
  return (
    <section className="bg-[#18191D] py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Heading Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h6 className="text-gray-400 text-lg mb-2">RECENT ARTICLES</h6>
          <h3 className="leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[55px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] inline-block">
            From our blogs.
          </h3>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {[1, 2].map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: index * 0.3,
              }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="mb-4">
                <motion.img
                  src={
                    index === 0
                      ? "https://vie-nextjs.themescamp.com/img/blog/1.jpg"
                      : "https://vie-nextjs.themescamp.com/img/blog/2.jpg"
                  }
                  alt="Blog"
                  className="shadow-lg"
                />
              </div>
              <div className="text-gray-300">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <a href="/blog/blog-dark/" className="hover:underline">
                    06 AUGUST
                  </a>
                  <span>/</span>
                  <a
                    href="/blog/blog-dark/"
                    className=" text-[#12c2e9] text-[12px] "
                  >
                    WORDPRESS
                  </a>
                </div>
                <h5 className="text-xl font-semibold text-white mb-7">
                  <a
                    href="/blog-details/blog-details-dark/"
                    className="hover:text-aqua md:text-3xl text-xl sm:text-2xl "
                  >
                    How to use solid color combine with simple furnitures.
                  </a>
                </h5>
                <div>
                  <motion.a
                    href="/blog-details/blog-details-dark/"
                    className="relative inline-block px-2 py-1 uppercase tracking-widest text-[13px] font-light after:content-[''] after:w-[45%] after:h-full after:bg-white/5 after:absolute after:left-0 after:top-0"
                    whileHover={{ scale: 1.05 }}
                    data-cursor-pointer
                  >
                    Read More
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
