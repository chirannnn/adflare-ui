const WorksHeader = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center justify-center bg-[#18191d] overflow-hidden">
      {/* Main Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold  uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] mb-4 inline-block">
            Amazing Works
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-400">
            Creativity involves breaking out of expected &amp; repeatable
            patterns in order to look at things in a different way than ever
            before.
          </p>
        </div>
      </div>

      {/* Background Text */}
      <div
        className="absolute inset-0  items-center justify-center pointer-events-none z-0 hidden md:flex "
        style={{
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <span
          className="text-[15vw] sm:text-[20vw] md:text-[25vw] lg:text-[30vw] font-bold uppercase text-transparent opacity-40"
          style={{
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.1)",
          }}
        >
          Works
        </span>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[70%] -z-[0]">
        <div className="absolute left-[-150px] sm:left-[-250px] top-[20%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-gradient-to-br from-[#059dff] to-[#36c6f0] opacity-25 blur-[50px] sm:blur-[100px]" />
        <div className="absolute right-[-150px] sm:right-[-250px] top-[-10%] sm:top-[-250px] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-gradient-to-br from-[#fb5343] to-[#6549d5] opacity-25 blur-[50px] sm:blur-[100px]" />
      </div>
    </header>
  );
};

export default WorksHeader;
