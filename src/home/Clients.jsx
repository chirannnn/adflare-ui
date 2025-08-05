import { motion } from "framer-motion";
import React from "react";

const clients = [
  {
    id: 1,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/01.png",
    link: "#0",
    name: "www.Vie.com",
  },
  {
    id: 2,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/02.png",
    link: "#0",
    name: "www.AceTech.com",
  },
  {
    id: 3,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/03.png",
    link: "#0",
    name: "www.NovaCorp.com",
  },
  {
    id: 4,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/04.png",
    link: "#0",
    name: "www.PixlStudio.com",
  },
  {
    id: 5,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/05.png",
    link: "#0",
    name: "www.DevEdge.com",
  },
  {
    id: 6,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/06.png",
    link: "#0",
    name: "www.InnoWave.com",
  },
  {
    id: 7,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/07.png",
    link: "#0",
    name: "www.CloudNet.com",
  },
  {
    id: 8,
    img: "https://vie-nextjs.themescamp.com/img/clients/brands/dark/08.png",
    link: "#0",
    name: "www.TechFusion.com",
  },
];

export default function Clients() {
  return (
    <section className="clients bg-[#101214] text-white p-5 sm:p-2">
      <div className="container max-w-[1200px] mx-auto px-6 mb-30">
        <div className="flex flex-wrap items-center">
          <div className="w-full lg:w-1/3 mb-8 lg:mb-0 lg:pr-12 flex items-center">
            <div>
              <h6 className="text-lg text-gray-400 mb-4">BEST FEATURES</h6>
              <h3 className="inline-block leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] mb-6">
                Our Clients
              </h3>
              <p className="text-gray-300">
                Our area of practice is quite wide: design, graphics, branding,
                development.
              </p>
            </div>
          </div>
          <div className="w-full lg:w-2/3 flex flex-wrap justify-center items-center">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                className="w-1/2 md:w-1/4 p-4 text-center relative group flex justify-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <a
                  href={client.link}
                  className="block relative p-4"
                  style={{ border: "1px solid rgba(255, 255, 255, 0.05)" }}
                >
                  <img
                    src={client.img}
                    alt="Client Logo"
                    className="w-full max-w-[120px] h-auto p-6 transition duration-300"
                  />
                  {/* Website name on hover */}
                  <span
                    className="absolute inset-0 flex items-center justify-center text-[#a4a7b1] bg-[#101214] text-sm opacity-0 group-hover:opacity-100 transition duration-300"
                    style={{ border: "1px solid rgba(255, 255, 255, 0.05)" }}
                  >
                    {client.name}
                  </span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
