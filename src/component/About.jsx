import React from "react";
import MaishaImage from "../assets/artist/Maisha.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 sm:px-12 py-16 bg-gradient-to-br from-[#F7EAF8] via-[#EADCF6] to-[#e3c1e9]"
    >
      {/* Artist Image */}
      <div className="md:w-1/3 w-full flex justify-center mb-8 md:mb-0">
        <img
          src={MaishaImage}
          alt="Maisha Tabassum"
          className="rounded-full shadow-lg w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover"
        />
      </div>

      {/* Artist Info */}
      <div className="md:w-2/3 w-full md:pl-12 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#7A4E67] mb-4">
          Maisha Tabassum
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-[#5C3A50] leading-relaxed">
        <p>Welcome to my world of colors and creativity! </p>
        I am passionate about creating unique art that brings life to your walls. My collection includes original paintings, prints, and custom-made artwork for art lovers around the world.
        Discover your next favorite artwork — handcrafted and made with love.
        </p>
      </div>
    </section>
  );
};

export default About;
