import React from "react";

const IntroSection = () => {
  return (
    <section className="py-20 md:py-30 pb-20 md:pb-30 bg-[#111215]">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid grid-cols-12 gap-8 items-start">
          {" "}
          {/* Increased gap for better spacing */}
          {/* Title Section */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <h4 className="text-[28px] text-white font-medium mb-4">
              Who We Are?
            </h4>{" "}
            {/* Added mb-4 for margin bottom */}
          </div>
          {/* Content Section */}
          <div className="col-span-12 md:col-span-8 lg:col-span-9">
            {" "}
            {/* Adjusted lg:col-span to 9 to fill remaining space */}
            <div className="text">
              <p className="mb-4 text-[#a4a7b1] text-lg font-light leading-relaxed">
                {" "}
                {/* Changed leading-[2] to leading-relaxed for better readability */}
                We develop creative solutions for small and big brands alike,
                build authentic product identities, and much more. Lorem ipsum
                dolor sit amet, consectetur adipiscing elit.
              </p>
              <p className="text-[#a4a7b1] text-lg font-light leading-relaxed">
                Lorem in id tristique in elementum leo nisi eleifend placerat
                magna lacus elementum ornare vehicula odio posuere quisque
                ultrices tempus cras id blandit maecenas in ornare quis dolor
                tempus risus vitae feugiat fames aliquet sed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
