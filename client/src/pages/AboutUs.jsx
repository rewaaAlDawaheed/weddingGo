import React from "react";
import {
  FaHeart,
  FaLightbulb,
  FaStar,
  FaUsers,
  FaCheckCircle,
  FaQuoteLeft,
} from "react-icons/fa";
import HeroSection from "../components/HeroSection";

// Placeholder images - replace with your actual high-quality images
const heroImageUrl =
  "https://images.unsplash.com/photo-1670529776180-60e4132ab90c?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const storyImageUrl =
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VkZGluZyUyMGRldGFpbHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=80";

const ValueCard = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
    <div className="text-pink-500 mb-4 inline-block">
      {React.cloneElement(icon, { size: 48 })}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

const AboutUs = () => {
  return (
    <div className="bg-rose-50 min-h-screen flex flex-col pt-20">
      <main className="flex-grow">
        <HeroSection
          backgroundImage={heroImageUrl}
          title={
            <>
              عن <span className="text-pink-400">WeddingGo</span>
            </>
          }
          description="نحن نؤمن بأن كل قصة حب تستحق احتفالاً استثنائياً. في WeddingGo، نجعل أحلام زفافكم حقيقة لا تُنسى."
        />

        {/* Our Story & Mission Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  قصتنا: شغف بتحويل اللحظات إلى ذكريات
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  بدأت WeddingGo بفكرة بسيطة: تبسيط عملية التخطيط لحفلات الزفاف
                  المعقدة وجعلها تجربة ممتعة وخالية من التوتر. انطلاقاً من
                  خبرتنا العميقة في تنظيم الفعاليات وعشقنا لكل ما يتعلق
                  بالأعراس، أسسنا هذه المنصة لتكون وجهتكم الأولى لكل ما تحتاجونه
                  ليومكم الكبير.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  مهمتنا هي أن نوفر لكم الأدوات، الإلهام، والخبراء لمساعدتكم في
                  تصميم وتنفيذ حفل زفاف يعكس شخصيتكم الفريدة ويتجاوز كل
                  توقعاتكم.
                </p>
                <div className="bg-pink-50 p-6 rounded-lg border-r-4 border-pink-500">
                  <FaQuoteLeft className="text-pink-400 text-3xl mb-3" />
                  <p className="text-gray-700 italic">
                    "نجاح حفل زفافكم هو شغفنا الأكبر. نحن هنا لنكون شركاءكم في
                    كل خطوة، من الفكرة الأولى وحتى آخر لحظة من الاحتفال."
                  </p>
                </div>
              </div>
              <div className="mt-8 md:mt-0">
                <img
                  src={storyImageUrl}
                  alt="تفاصيل التخطيط لحفل زفاف"
                  className="rounded-xl shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Core Values Section */}
        <section className="py-16 lg:py-24 bg-rose-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                قيمنا الأساسية
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                المبادئ التي توجه كل ما نقوم به في WeddingGo لضمان تقديم الأفضل
                لكم.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <ValueCard
                icon={<FaHeart />}
                title="الشغف والإتقان"
                description="نضع قلوبنا في كل تفصيل، ونسعى للكمال في كل خدمة نقدمها."
              />
              <ValueCard
                icon={<FaLightbulb />}
                title="الإبداع والابتكار"
                description="نبحث دائماً عن أفكار جديدة وفريدة لجعل حفلكم مميزاً ولا يُشبه أي حفل آخر."
              />
              <ValueCard
                icon={<FaStar />}
                title="الجودة والتميز"
                description="نلتزم بأعلى معايير الجودة في اختيار شركائنا وتقديم خدماتنا."
              />
              <ValueCard
                icon={<FaUsers />}
                title="التركيز على العميل"
                description="رضاكم هو أولويتنا. نستمع إليكم و نعمل بجد لتحقيق رؤيتكم."
              />
            </div>
          </div>
        </section>

        {/* Why Choose Us Section (Optional, could be similar to values) */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                لماذا تختارون <span className="text-pink-500">WeddingGo</span>؟
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                نقدم لكم تجربة تخطيط زفاف شاملة ومميزة تجمع بين الخبرة والإبداع.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-gray-700">
              <div className="bg-rose-50 p-6 rounded-lg shadow-sm">
                <FaCheckCircle className="text-pink-500 text-3xl mb-3" />
                <h3 className="font-semibold text-lg mb-2">
                  شبكة واسعة من الموردين
                </h3>
                <p className="text-sm">
                  نصلكم بأفضل المصورين، منسقي الزهور، قاعات الأفراح، والمزيد، مع
                  ضمان الجودة والأسعار التنافسية.
                </p>
              </div>
              <div className="bg-rose-50 p-6 rounded-lg shadow-sm">
                <FaCheckCircle className="text-pink-500 text-3xl mb-3" />
                <h3 className="font-semibold text-lg mb-2">تخطيط شخصي ومخصص</h3>
                <p className="text-sm">
                  نعمل معكم بشكل وثيق لفهم رؤيتكم وتقديم حلول مخصصة تناسب ذوقكم
                  وميزانيتكم.
                </p>
              </div>
              <div className="bg-rose-50 p-6 rounded-lg shadow-sm">
                <FaCheckCircle className="text-pink-500 text-3xl mb-3" />
                <h3 className="font-semibold text-lg mb-2">راحة بال تامة</h3>
                <p className="text-sm">
                  دعوا لنا عناء التفاصيل والترتيبات. مهمتنا هي أن تستمتعوا بكل
                  لحظة في طريقكم نحو يومكم الكبير.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutUs;
