import React from "react";

export default function AboutSection() {
  const aboutImageUrl =
    "https://res.cloudinary.com/dcbnfague/image/upload/v1746950008/368134604866fe558c9cae606cd2bf60e2dbe0da_fqay30.jpg";

  return (
    <section className="py-24 bg-white">
      <div className="container  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Content */}
          <div className="w-full md:w-1/2 space-y-6 text-right">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              من نحن
            </h2>
            <p className="text-2xl text-gray-800 leading-relaxed">
              شركة متخصصة في خدمات تنظيم حفلات الزفاف والأفراح
            </p>
            <p className="text-xl text-gray-600">
              نحن موقع متخصص في تقديم خدمات تنظيم الزفاف الشاملة لكافة التفاصيل
              من قاعة الحفل والتصوير و الزفة والموسيقى و الديكور الخاص والكوشة
              تنظيم الحفل كامل مع أفضل الفرق المدربة ولدينا العديد من الباقات
              التي ستسهل عليك تنظيم يوم زفافك
            </p>
          </div>
          {/* Image */}
          <div className="w-[26rem] h-[30rem] md:ms-auto max-w-full">
            <img
              src={aboutImageUrl}
              alt="منظمي حفلات الزفاف"
              className="rounded-t-full shadow-lg w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
