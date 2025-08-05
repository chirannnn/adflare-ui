import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

const ContactPage = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);

    // Hide success message after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-[#111215] text-[#d1d1d1] overflow-x-hidden relative z-10">
      <section className="py-28">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-24 gap-8">
            {/* Left Side - Contact Form */}
            <div className="form md:mb-12">
              <h4 className="text-3xl font-bold bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] bg-clip-text text-transparent mb-12">
                Get In Touch.
              </h4>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-3 border-b border-[#2a2a2e] text-[#d1d1d1] focus:outline-none focus:border-[#12c2e9]"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border-b border-[#2a2a2e] text-[#d1d1d1] focus:outline-none focus:border-[#12c2e9]"
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    placeholder="Message"
                    rows="4"
                    className="w-full p-3 border border-[#2a2a2e] text-[#d1d1d1] focus:outline-none focus:border-[#12c2e9]"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="mt-4 px-8 py-4 text-sm font-semibold text-white border border-white transition duration-300 hover:bg-white hover:text-black"
                >
                  Send Message
                </button>
              </form>

              {/* Success Message */}
              {formSubmitted && (
                <p className="mt-4 text-green-400">
                  ✅ Your message has been sent successfully!
                </p>
              )}
            </div>

            {/* Right Side - Contact Info */}
            <div className="cont-info">
              <h4 className="text-3xl font-bold bg-gradient-to-r from-[#12c2e9] via-[#c471ed] to-[#f64f59] bg-clip-text text-transparent mb-12">
                Contact Info.
              </h4>
              <div className="space-y-10">
                <div>
                  <h3 className="text-[20px] font-semibold tracking-widest mb-2">
                    Let's Talk.
                  </h3>
                  <div className="space-y-1 text-[15px] text-gray-400">
                    <h5>
                      <a
                        href="mailto:Email@example.com"
                        className="hover:text-[#f0f0f0]"
                      >
                        Email@example.com
                      </a>
                    </h5>
                    <h5>+4.930.705.5448</h5>
                  </div>
                </div>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-widest mb-2">
                    Visit Us.
                  </h3>
                  <div className="text-[15px] text-gray-400">
                    <h6>
                      504 Josier St, Adayar,
                      <br />
                      Chennai-600000
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <div className="map h-[400px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d43974.50893453265!2d80.23262526202572!3d13.046224489385596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526667a7d738bf%3A0xf707957536204422!2sNungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1741679240496!5m2!1sen!2sin"
          width="100%"
          height="100%"
          loading="lazy"
          className="border-0"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage;
