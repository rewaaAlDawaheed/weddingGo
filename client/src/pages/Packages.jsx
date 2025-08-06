import { FiHelpCircle } from "react-icons/fi"; // Example icons
import PricingSection from "../components/home/PricingSection";
import HeroSection from "../components/HeroSection";

// Placeholder image for the hero section
const pricingHeroImageUrl =
  "https://images.unsplash.com/photo-1596352536485-85b79a7ea8e4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const Packages = () => {
  return (
    <div className="bg-rose-50 min-h-screen flex flex-col pt-20">
      <main className="flex-grow">
        <HeroSection
          backgroundImage={pricingHeroImageUrl}
          title="باقاتنا وأسعارنا"
          description="نقدم لكم باقات متنوعة ومرنة لتناسب جميع الاحتياجات والميزانيات. اكتشفوا الباقة المثالية لزفاف أحلامكم."
        />

        <PricingSection />

        {/* FAQ Section (Optional but Recommended) */}
        <section className="pt-16 pb-24 lg:pt-24 lg:pb-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 lg:mb-16">
              <FiHelpCircle size={40} className="text-pink-500 mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
                أسئلة شائعة حول الأسعار
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                نجيب هنا على بعض الأسئلة التي قد تكون لديكم حول باقاتنا
                وتسعيرنا.
              </p>
            </div>
            <div className="max-w-3xl mx-auto space-y-6">
              {/* FAQ Item 1 */}
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">
                  هل يمكنني تخصيص الباقات؟
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  نعم بالتأكيد! نحن نؤمن بأن كل حفل زفاف فريد. إذا لم تجد باقة
                  تناسبك تماماً، يمكننا العمل معكم لإنشاء باقة مخصصة تلبي جميع
                  متطلباتكم وميزانيتكم. تواصلوا معنا لمناقشة التفاصيل.
                </p>
              </div>
              {/* FAQ Item 2 */}
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">
                  ما الذي يؤثر على سعر الباقة؟
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  تعتمد تكلفة الباقة على عدة عوامل، بما في ذلك حجم الحفل، مدى
                  تعقيد التخطيط المطلوب، عدد الخدمات المضمنة، اختيار الموردين،
                  وموقع الحفل. نقدم شفافية كاملة في التسعير.
                </p>
              </div>
              {/* FAQ Item 3 */}
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">
                  هل تشمل الأسعار ضريبة القيمة المضافة؟
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  الأسعار المعروضة قد لا تشمل ضريبة القيمة المضافة أو أي رسوم
                  إضافية أخرى ما لم يُذكر ذلك صراحة. سيتم توضيح جميع التكاليف
                  بشكل كامل في عرض الأسعار النهائي.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Packages;
