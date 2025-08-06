const PricingCard = ({
  title,
  price,
  features,
  borderColorClass,
  currency = "$",
}) => {
  return (
    <div
      className={`bg-[#FFFAFD] border-2 ${borderColorClass} rounded-xl p-6 md:p-8 mt-4 shadow-lg w-full flex flex-col text-right`}
    >
      <h3 className="text-3xl font-bold text-center mb-6 text-gray-800">
        {title}
      </h3>
      <div className="text-center mb-8 flex items-center gap-2 justify-center">
        <span className="text-sm text-gray-500">السعر:</span>
        <span className="text-5xl font-black text-gray-900">
          {currency}
          {price}
        </span>
      </div>
      <ul className="space-y-4 flex-grow mb-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start text-xl">
            <span className="text-xl text-gray-600 ml-2 mt-[-2px]"> •</span>
            <span className="text-gray-700 leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const packagesData = [
  {
    id: "bronze",
    title: "الباقة البرونزية",
    price: "3000",
    borderColorClass: "border-[#7C4016]",
    features: [
      "قاعة زفاف متوسطة",
      "ديكور بسيط وأنيق",
      "موسيقى DJ",
      "زفة تقليدية",
      "تصوير فوتوغرافي فقط (5 ساعات)",
      "توزيعات زفاف أساسية",
      "منظم حفل خلال يوم الزفاف فقط",
    ],
  },
  {
    id: "gold",
    title: "الباقة الذهبية",
    price: "7000",
    borderColorClass: "border-[#A7B300]",
    features: [
      "قاعة فاخرة مع خدمات ضيافة متكاملة",
      "ديكور فاخر حسب الثيم المختار",
      "فرقة موسيقية حية + DJ",
      "زفة ملكية مع مؤثرات خاصة ونار باردة",
      "تصوير احترافي (فيديو + فوتو + طائرة درون) طوال اليوم",
      "توزيعات فاخرة مخصصة بالأسماء والتاريخ",
      "تنظيم كامل من مرحلة التخطيط حتى نهاية الحفل",
      "منسق خاص لمرافقة العروس والعريس",
    ],
  },
  {
    id: "silver",
    title: "الباقة الفضية",
    price: "5000",
    borderColorClass: "border-[#C0C0C0]",
    features: [
      "قاعة زفاف راقية",
      "ديكور متناسق ومميز بالورود",
      "فرقة موسيقية حية أو DJ حسب الاختيار",
      "زفة مميزة مع مؤثرات ضوئية",
      "تصوير فوتوغرافي وفيديو (8 ساعات)",
      "توزيعات زفاف بتصميم خاص",
      "تنظيم شامل ليوم الحفل وتحضير ما قبله",
    ],
  },
];

const PricingSection = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-12 md:mb-16 text-gray-800">
          الباقات والأسعار
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start mb-4">
          {/* Manually order them to match image: Bronze, Gold, Silver */}
          {packagesData.find((p) => p.id === "bronze") && (
            <PricingCard
              key={packagesData.find((p) => p.id === "bronze").id}
              {...packagesData.find((p) => p.id === "bronze")}
            />
          )}
          {packagesData.find((p) => p.id === "gold") && (
            <PricingCard
              key={packagesData.find((p) => p.id === "gold").id}
              {...packagesData.find((p) => p.id === "gold")}
            />
          )}
          {packagesData.find((p) => p.id === "silver") && (
            <PricingCard
              key={packagesData.find((p) => p.id === "silver").id}
              {...packagesData.find((p) => p.id === "silver")}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PricingSection;
