import React from "react";

const BlogHeader = () => {
  return (
    <section className="bg-[#18191d] py-20 pt-60">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="lg:w-7/12 md:w-9/12 text-center">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] bg-clip-text text-transparent inline-block">
                Our News.
              </h1>
              <p className="text-gray-400 mt-5">
                All the most current news and events of our creative team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHeader;
