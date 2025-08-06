import React from "react";
import HeroSection from "../components/HeroSection";
import BlogSection from "../components/BlogSection";
import MoreBlogs from "../components/blogs/MoreArticles";

export default function Blog() {
  return (
    <div className="pt-20">
      <HeroSection
        backgroundImage="https://res.cloudinary.com/dcbnfague/image/upload/v1747015617/9aa5262339c07a8fa142bb4e2267fc3426c39898_ezwmep.jpg"
        title="المدونة"
        description="احصل على أفضل النصائح من المقالات التي نقدمها لك من تجربة الآخرين"
      />
      <BlogSection title="مقال مقترح لك :" />
      <MoreBlogs />
    </div>
  );
}
