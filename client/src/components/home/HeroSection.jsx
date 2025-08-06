import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const backgroundImageUrl =
    "https://res.cloudinary.com/dcbnfague/image/upload/v1746947714/68dcfa881c677bd04c698077cdbe08483cb1ecf9_mf9aib.webp";

  return (
    <div
      className="relative h-screen bg-cover bg-center flex items-center justify-start"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Content */}
      <div className="md:mt-10 relative z-10 text-start space-y-8 px-4 sm:px-6 lg:px-8 max-w-[82rem] w-full mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-24">
          نظم حفل زفافك وأجعلها
          <br />
          ليلة العمر التي تحلم بها
        </h1>
        <div className="flex flex-col sm:flex-row items-center justify-start gap-4 sm:gap-6">
          <Link
            to="/signup"
            className="bg-custom-pink text-custom-pink-text px-8 py-3 rounded-md text-lg font-medium hover:bg-pink-200 transition-colors w-full sm:w-auto"
          >
            نظم حفلة زفافك
          </Link>
          <Link
            to="/signup"
            className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-white hover:text-gray-900 transition-colors w-full sm:w-auto"
          >
            انضم كمنظم حفلات
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
