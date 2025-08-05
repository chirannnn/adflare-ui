import React from "react";
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Features = () => {
  const features = [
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
      icon: <i className="fas fa-share-alt"></i>,
      title: "Social Media Marketing",
      content:
        "Enhancing your brand presence with strategic social media marketing.",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      className="services relative bg-[#101214] text-white py-8"
    >
      <div className="container max-w-[1200px] mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false, amount: 0.2 }}
          className="flex justify-center"
        >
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
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: index * 0.2,
              }}
              viewport={{ once: false, amount: 0.2 }}
              className="bg-[#101214] py-20 px-8 text-center shadow-lg transition-transform duration-300 relative flex flex-col items-center"
              style={{ border: "1px solid rgba(255, 255, 255, 0.05)" }}
            >
              {/* Icon with Hover Effect */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="relative w-20 h-20 flex items-center justify-center text-white mb-6"
              >
                <span className="relative z-10 text-[22px]">
                  {feature.icon}
                </span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] opacity-10"></span>
              </motion.div>

              <h6 className="text-xl font-semibold mb-4">{feature.title}</h6>
              <p className="text-[#a4a7b1]">{feature.content}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Features;
