import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Transparent Navbar */}
      <nav
        className={`fixed w-full z-50 transition-transform duration-500 ${
          isScrolled ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{ backgroundColor: "transparent" }}
      >
        <div className="container max-w-[1200px] mx-auto px-4 flex items-center justify-between py-4">
          <Link to="/" className="logo">
            <h1 className="text-3xl text-white">AdFlare</h1>
          </Link>

          <button
            className="text-white text-2xl focus:outline-none lg:hidden"
            onClick={toggleMobileMenu}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
          </button>

          <div className="lg:flex lg:items-center lg:w-auto hidden">
            <ul className="lg:flex lg:space-x-14 space-y-4 lg:space-y-0 lg:items-center">
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/works"
                >
                  Works
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Dark Navbar */}
      <nav
        className={`fixed w-full z-50 transition-transform duration-500 ${
          isScrolled ? "translate-y-0" : "-translate-y-full"
        } shadow-md`}
        style={{ backgroundColor: "#1A1D20" }}
      >
        <div className="container max-w-[1200px] mx-auto px-4 flex items-center justify-between py-4">
          <Link to="/" className="logo">
            <h1 className="text-3xl text-white">AdFlare</h1>
          </Link>

          <button
            className="text-white text-2xl focus:outline-none lg:hidden"
            onClick={toggleMobileMenu}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
          </button>

          <div className="lg:flex lg:items-center lg:w-auto hidden">
            <ul className="lg:flex lg:space-x-14 space-y-4 lg:space-y-0 lg:items-center">
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/works"
                >
                  Works
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  className="text-white hover:text-gray-400 transition duration-300"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-[72px] left-0 w-full overflow-hidden bg-[#11141b] text-center z-[9999] transition-all duration-300 ease-linear transform origin-top ${
          isMobileMenuOpen ? "opacity-100 h-auto py-4" : "opacity-0 h-0 py-0"
        } lg:hidden`}
      >
        <ul className="space-y-4 font-sans">
          <li>
            <Link
              className="text-white text-1xl hover:text-gray-400 transition duration-300"
              to="/"
              onClick={toggleMobileMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="text-white text-1xl hover:text-gray-400 transition duration-300"
              to="/about"
              onClick={toggleMobileMenu}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              className="text-white text-1xl hover:text-gray-400 transition duration-300"
              to="/works"
              onClick={toggleMobileMenu}
            >
              Works
            </Link>
          </li>
          <li>
            <Link
              className="text-white text-1xl hover:text-gray-400 transition duration-300"
              to="/blog"
              onClick={toggleMobileMenu}
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              className="text-white text-1xl hover:text-gray-400 transition duration-300"
              to="/contact"
              onClick={toggleMobileMenu}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
