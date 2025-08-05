import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="about-us py-20 bg-[#111215] relative z-[3] overflow-x-hidden">
      <div className="container max-w-[1200px] mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="lg:w-6/12 w-full md:mb-12"
          >
            <div className="mb-12">
              <h6 className="font-light uppercase tracking-widest mb-4 text-[#a4a7b1]">
                About Us
              </h6>
              <h3 className="font-semibold uppercase tracking-wide mb-8 text-[40px] text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59]">
                Our Company
              </h3>
              <p className="text-[#a4a7b1] text-lg font-light leading-8 mb-4">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam.
              </p>
              <a
                href="#"
                className="inline-block mt-4 px-8 py-4 text-sm font-semibold text-white border border-white rounded-md transition duration-300 hover:bg-white hover:text-black"
              >
                Read More
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="lg:w-5/12 w-full relative"
          >
            <img
              src="https://vie-nextjs.themescamp.com/img/feat.jpg"
              alt="Our Company"
              className="w-full rounded-lg shadow-lg"
            />

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute bottom-8 left-8 bg-black bg-opacity-70 p-6 rounded-lg text-white"
            >
              <div className="flex space-x-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <h4 className="text-4xl font-bold">
                    3<span className="text-[#12c2e9]">K</span>
                  </h4>
                  <h6 className="text-sm text-[#a4a7b1]">Happy Clients</h6>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <h4 className="text-4xl font-bold">
                    14<span className="text-[#c471ed]">K</span>
                  </h4>
                  <h6 className="text-sm text-[#a4a7b1]">Success Projects</h6>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
