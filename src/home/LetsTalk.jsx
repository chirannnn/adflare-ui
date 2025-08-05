const LetsTalk = () => {
  return (
    <section
      className="relative bg-cover bg-center py-16 md:py-24 lg:py-32 text-white bg-[#18191D]"
      style={{
        backgroundImage:
          "url('https://vie-nextjs.themescamp.com/img/patrn.svg')",
      }}
    >
      <div className="max-w-[90%] md:max-w-[85%] lg:max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left w-full md:w-3/4">
            <h6 className="text-sm md:text-base uppercase tracking-widest mb-4 text-[#12c2e9]">
              Let’s Talk
            </h6>
            <h2
              className="font-bold leading-[1.2] uppercase mb-5 text-transparent stroke-white"
              style={{
                fontSize: "4vw",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#fff",
              }}
            >
              ABOUT YOUR <br />{" "}
              <span className="leading-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-red-400 inline-block px-3 py-1 text-white">
                NEXT PROJECT
              </span>
              <span
                style={{
                  WebkitTextStrokeWidth: "1px",
                  WebkitTextStrokeColor: "#fff",
                }}
              >
                .
              </span>
            </h2>
          </div>
          <div className="w-full md:w-auto flex justify-center md:justify-end">
            <a
              href="#"
              className="inline-block mt-4 px-8 py-4 text-sm font-semibold text-white border border-white rounded-md transition duration-300 hover:bg-white hover:text-black"
              data-cursor-pointer
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsTalk;
