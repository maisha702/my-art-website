import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link } from "react-router-dom";
import HomeNavbar from "../component/homeNavbar";
import About from "../component/About";
import Footer from "../component/Footer";

function Home() {
  return (
    <>
      <HomeNavbar />

      <div className="min-h-screen pt-28 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 bg-gradient-to-br from-[#F7EAF8] via-[#EADCF6] to-[#e3c1e9]">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-md text-[#7A4E67] mb-4 text-center">
          cre<span className="text-[#b97aa1]">ART</span>ive by Maisha
        </h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#7A4E67] mb-6 text-center">
          Discover Unique Artwork
        </h2>

        <p className="text-base sm:text-lg md:text-xl max-w-full sm:max-w-xl md:max-w-2xl text-center text-[#5C3A50] leading-relaxed mb-8">
          Bring colors and imagination into your space with exclusive art pieces
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full max-w-xs sm:max-w-md md:max-w-lg">
          <ScrollLink
            to="about"
            smooth={true}
            duration={500}
            className="flex-1 text-center px-6 sm:px-8 py-3 rounded-xl bg-[#af88c6] hover:bg-[#B889D1] text-white font-medium shadow-md transition-transform duration-300 transform hover:-translate-y-1 cursor-pointer select-none"
          >
            About Us
          </ScrollLink>

          <Link
            to="/gallery"
            className="flex-1 text-center px-6 sm:px-8 py-3 rounded-xl bg-[#af88c6] hover:bg-[#B889D1] text-white font-medium shadow-md transition-transform duration-300 transform hover:-translate-y-1"
          >
            Explore Our Work
          </Link>
        </div>
      </div>

      <About />
      <Footer />
    </>
  );
}

export default Home;
