import React from "react";

const HeroSection = ({ backgroundImage, title, description }) => {
  return (
    <section
      className="relative bg-cover bg-center py-32 md:py-40 text-white md:min-h-[450px]"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${backgroundImage})`,
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">{title}</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
