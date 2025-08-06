import React from "react";

import ServicesSection from "../components/home/ServicesSection";
import HeroSection from "../components/HeroSection";

const servicesHeroImageUrl =
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2VkZGluZyUyMHNlcnZpY2VzfGVufDB8fDB8fHww&auto=format&fit=crop&w=1200&q=80";

const OurServices = () => {
  return (
    <div className="bg-rose-50 min-h-screen flex flex-col pt-20">
      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection
          backgroundImage={servicesHeroImageUrl}
          title="خدماتنا المتكاملة لزفاف أحلامك"
          description="في WeddingGo، نقدم مجموعة شاملة من الخدمات المصممة خصيصاً لتلبية كل احتياجاتكم وتحويل يوم زفافكم إلى ذكرى لا تُنسى. اكتشفوا كيف يمكننا مساعدتكم."
        />
        {/* Services Grid Section */}
        <ServicesSection />
        {/* How We Work / Our Process (Optional Section) */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
                كيف نعمل معكم؟
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                عمليتنا بسيطة ومرنة، مصممة لتوفير الراحة لكم في كل خطوة.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="bg-pink-100 text-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="font-semibold text-xl mb-2 text-gray-800">
                  الاستشارة الأولية
                </h3>
                <p className="text-gray-600 text-sm">
                  نبدأ بجلسة استماع لفهم رؤيتكم، احتياجاتكم، وميزانيتكم.
                </p>
              </div>
              <div className="p-6">
                <div className="bg-pink-100 text-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="font-semibold text-xl mb-2 text-gray-800">
                  التخطيط والتصميم
                </h3>
                <p className="text-gray-600 text-sm">
                  نضع خطة مفصلة ونقدم لكم أفضل الخيارات والمقترحات الإبداعية.
                </p>
              </div>
              <div className="p-6">
                <div className="bg-pink-100 text-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="font-semibold text-xl mb-2 text-gray-800">
                  التنفيذ والمتابعة
                </h3>
                <p className="text-gray-600 text-sm">
                  نتولى التنفيذ بدقة واحترافية، مع إبقائكم على اطلاع دائم حتى
                  يوم الحفل.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default OurServices;
