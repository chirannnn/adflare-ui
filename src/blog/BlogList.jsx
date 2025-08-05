import React, { useState } from "react";

const BlogList = () => {
  const blogs = [
    {
      img: "https://vie-nextjs.themescamp.com/img/blog/l1.jpg",
      date: "07 August",
      tags: ["WordPress", "Themeforest"],
      title: "How to use solid color combine with simple furnitures.",
      description: "My job is simple and sophisticated...",
      link: "/blog-details/blog-details-dark/",
    },
    {
      img: "https://vie-nextjs.themescamp.com/img/blog/l2.jpg",
      date: "07 August",
      tags: ["WordPress"],
      title: "Build a Beautiful Blog With Ease",
      description: "My job is simple and sophisticated...",
      link: "/blog-details/blog-details-dark/",
    },
    {
      img: "https://vie-nextjs.themescamp.com/img/blog/l3.jpg",
      date: "07 August",
      tags: ["WordPress", "Themeforest"],
      title: "Build a Beautiful Blog With Ease",
      description: "My job is simple and sophisticated...",
      link: "/blog-details/blog-details-dark/",
    },
    {
      img: "https://vie-nextjs.themescamp.com/img/blog/l1.jpg",
      date: "08 August",
      tags: ["React", "Next.js"],
      title: "Mastering Next.js for Your Blog",
      description: "Master the ins and outs of Next.js...",
      link: "/blog-details/blog-details-dark/",
    },
    {
      img: "https://vie-nextjs.themescamp.com/img/blog/l2.jpg",
      date: "09 August",
      tags: ["Tailwind", "CSS"],
      title: "Styling with Tailwind Made Easy",
      description: "Explore the powerful capabilities of Tailwind...",
      link: "/blog-details/blog-details-dark/",
    },
    {
      img: "https://vie-nextjs.themescamp.com/img/blog/l1.jpg",
      date: "08 August",
      tags: ["React", "Next.js"],
      title: "Mastering Next.js for Your Blog",
      description: "Master the ins and outs of Next.js...",
      link: "/blog-details/blog-details-dark/",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 3;

  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);

  const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-[#111215]">
      <div className="container max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col gap-10">
          {currentBlogs.map((blog, index) => (
            <div
              key={index}
              className="flex items-center border-b border-gray-700 pb-6"
            >
              <div className="w-[350px]">
                <img src={blog.img} alt="blog" className="w-full h-auto" />
              </div>
              <div className="pl-6">
                <div className="text-sm text-gray-400 mb-3">
                  <span className="mr-3">{blog.date}</span>/
                  {blog.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="ml-3 text-[#12c2e9] uppercase text-[12px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h5 className="text-xl text-white font-semibold mb-3">
                  <a href={blog.link}>{blog.title}</a>
                </h5>
                <p className="text-gray-400 mb-4">{blog.description}</p>
                <a
                  href={blog.link}
                  className="relative inline-block px-2 py-1 uppercase tracking-widest text-[13px] font-light after:content-[''] after:w-[45%] after:h-full after:bg-white/5 after:absolute after:left-0 after:top-0 text-amber-50"
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => paginate(i + 1)}
              className={`px-4 py-2 rounded-md transition-all duration-300 ${
                currentPage === i + 1
                  ? "bg-[#12c2e9] text-white"
                  : "text-[#12c2e9] hover:bg-[#12c2e9] hover:text-white"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
