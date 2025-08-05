import React from "react";

const AboutPage = () => {
  return (
    <header className="relative min-h-[75vh] flex flex-col items-center justify-center pt-32 md:pt-60">
      <div className="max-w-[960px] w-full mx-auto px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] bg-clip-text text-transparent">
          Our dedicated team of creatives is bursting with talent, experience,
          and passion for what we do.
        </h1>
        <div className="mt-10">
          <img
            src="https://vie-nextjs.themescamp.com/img/slid/about.jpg"
            alt="About"
            className="w-full max-w-[960px] mx-auto h-auto align-middle border-none"
          />
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[70%] bg-[#18191d] -z-10 overflow-hidden">
        <div className="absolute left-[-250px] top-[250px] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#059dff] to-[#36c6f0] opacity-25 blur-[100px]" />
        <div className="absolute right-[-250px] top-[-250px] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#fb5343] to-[#6549d5] opacity-25 blur-[100px]" />
      </div>
    </header>
  );
};

export default AboutPage;
