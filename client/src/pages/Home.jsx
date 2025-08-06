import React from "react";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import ServicesSection from "../components/home/ServicesSection";
import OurWorkSection from "../components/home/OurWorkSection";
import BlogSection from "../components/BlogSection";
import PricingSection from "../components/home/PricingSection";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />
      {/* About Us Section */}
      <AboutSection />
      {/* Services Section */}
      <ServicesSection />
      {/* Our Work Section */}
      <OurWorkSection />
      {/* Blog Section */}
      <BlogSection title={"مقالات تفيدك"} center />
      {/* Pricing Section */}
      <PricingSection />
    </div>
  );
};

export default Home;
