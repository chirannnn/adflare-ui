import React from "react";

const ContactHeader = () => {
  return (
    <header className="relative w-full min-h-[80vh] flex items-center justify-center bg-[#111215] overflow-hidden">
      {/* Main Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="color-font">
            Let's talk <br /> about your project
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-400">
            Feel free to ask me any question or let’s do to talk about our
            future collaboration.
          </p>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[70%] -z-[0]">
        <div className="absolute left-[-150px] sm:left-[-250px] top-[20%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-gradient-to-br from-[#059dff] to-[#36c6f0] opacity-25 blur-[50px] sm:blur-[100px]" />
        <div className="absolute right-[-150px] sm:right-[-250px] top-[-10%] sm:top-[-250px] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-gradient-to-br from-[#fb5343] to-[#6549d5] opacity-25 blur-[50px] sm:blur-[100px]" />
      </div>
    </header>
  );
};

export default ContactHeader;
