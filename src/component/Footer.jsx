import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#8c5e88] text-white py-2 sm:py-3">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center text-xs sm:text-sm md:text-base">
        Thank you for visiting us 🤍. &copy; {new Date().getFullYear()} creARTive by Maisha. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
