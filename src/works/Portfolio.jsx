import React, { useState, useEffect } from "react";

const items = [
  {
    id: 1,
    category: "graphic",
    title: "Creativity Demand",
    tags: ["Design", "WordPress"],
    image: "https://vie-nextjs.themescamp.com/img/portfolio/portfolio/1/1.jpg",
  },
  {
    id: 2,
    category: "web",
    title: "Through The Breaking",
    tags: ["Design", "WordPress"],
    image: "https://vie-nextjs.themescamp.com/img/portfolio/portfolio/1/2.jpg",
  },
  {
    id: 3,
    category: "brand",
    title: "Create With Creatives",
    tags: ["Design", "WordPress"],
    image: "https://vie-nextjs.themescamp.com/img/portfolio/portfolio/1/3.jpg",
  },
  {
    id: 4,
    category: "graphic",
    title: "Energies of Love",
    tags: ["Design", "WordPress"],
    image: "https://vie-nextjs.themescamp.com/img/portfolio/portfolio/1/4.jpg",
  },
  {
    id: 5,
    category: "web",
    title: "See It Yourself",
    tags: ["Design", "WordPress"],
    image: "https://vie-nextjs.themescamp.com/img/portfolio/portfolio/1/5.jpg",
  },
  {
    id: 6,
    category: "brand",
    title: "Blast From The Past",
    tags: ["Design", "WordPress"],
    image: "https://vie-nextjs.themescamp.com/img/portfolio/portfolio/1/6.jpg",
  },
];

const Portfolio = () => {
  const [filter, setFilter] = useState("*");
  const [filteredItems, setFilteredItems] = useState([]);

  useEffect(() => {
    if (filter === "*") {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter((item) => item.category === filter));
    }
  }, [filter]);

  return (
    <section className="container max-w-[1200px] mx-auto px-4 py-20 bg-[#111215]">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="lg:w-8/12 md:w-10/12">
            <div className="text-center">
              <h6 className="font-light text-[17px] uppercase tracking-[7px] mb-[10px] text-white">
                Portfolio
              </h6>
              <h3 className="leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59]">
                Our Recent Web Design &amp; <br />
                Some Past Projects.
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-10">
        <div className="flex flex-col">
          <div className="text-center">
            <div className="flex justify-center space-x-4">
              <div className="flex justify-center space-x-4">
                <button
                  className={`relative py-2 px-4 text-sm sm:text-base font-medium transition-colors duration-300 group ${
                    filter === "*"
                      ? "text-[#00b8d4]"
                      : "text-gray-400 hover:text-[#00b8d4]"
                  }`}
                  onClick={() => setFilter("*")}
                >
                  All
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#00b8d4] transform scale-x-0 origin-left transition-transform duration-300 ${
                      filter === "*" ? "scale-x-100" : "group-hover:scale-x-100"
                    }`}
                  ></span>
                </button>

                <button
                  className={`relative py-2 px-4 text-sm sm:text-base font-medium transition-colors duration-300 group ${
                    filter === "brand"
                      ? "text-[#00b8d4]"
                      : "text-gray-400 hover:text-[#00b8d4]"
                  }`}
                  onClick={() => setFilter("brand")}
                >
                  Branding
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#00b8d4] transform scale-x-0 origin-left transition-transform duration-300 ${
                      filter === "brand"
                        ? "scale-x-100"
                        : "group-hover:scale-x-100"
                    }`}
                  ></span>
                </button>

                <button
                  className={`relative py-2 px-4 text-sm sm:text-base font-medium transition-colors duration-300 group ${
                    filter === "web"
                      ? "text-[#00b8d4]"
                      : "text-gray-400 hover:text-[#00b8d4]"
                  }`}
                  onClick={() => setFilter("web")}
                >
                  Mobile App
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#00b8d4] transform scale-x-0 origin-left transition-transform duration-300 ${
                      filter === "web"
                        ? "scale-x-100"
                        : "group-hover:scale-x-100"
                    }`}
                  ></span>
                </button>

                <button
                  className={`relative py-2 px-4 text-sm sm:text-base font-medium transition-colors duration-300 group ${
                    filter === "graphic"
                      ? "text-[#00b8d4]"
                      : "text-gray-400 hover:text-[#00b8d4]"
                  }`}
                  onClick={() => setFilter("graphic")}
                >
                  Creative
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#00b8d4] transform scale-x-0 origin-left transition-transform duration-300 ${
                      filter === "graphic"
                        ? "scale-x-100"
                        : "group-hover:scale-x-100"
                    }`}
                  ></span>
                </button>
              </div>
            </div>
          </div>
          <div
            key={filteredItems.map((item) => item.id).join(",")}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 transition-opacity duration-300"
          >
            {filteredItems.map((item) => (
              <div key={item.id} className="animate-fadeInUp animate-delay-400">
                <div className="overflow-hidden relative">
                  <img
                    src={item.image}
                    alt="image"
                    className="w-full h-auto object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <div className="mt-4">
                  <h6 className="font-medium text-white">{item.title}</h6>
                  <span className="text-sm text-gray-400">
                    {item.tags.map((tag, index) => (
                      <a key={index} href="#0" className="mr-2">
                        {tag}
                      </a>
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
