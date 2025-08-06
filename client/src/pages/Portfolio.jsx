import React, { useState, useMemo } from "react";
import WorkItemCard from "../components/protfolio/WorkItemCard.jsx";
import HeroSection from "../components/HeroSection.jsx";

const workCategories = [
  { id: "all", name: "الكل" },
  { id: "photography", name: "تصوير فوتوغرافي" },
  { id: "venue", name: "تنسيق قاعات" },
  { id: "bouquets", name: "باقات ورد" },
  { id: "catering", name: "بوفيهات" },
];

const workItemsData = [
  {
    id: 1,
    title: "حفل زفاف الأحلام: سارة وأحمد",
    category: "photography",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2VkZGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: 2,
    title: "قاعة الأمير الفاخرة",
    category: "venue",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1673569490592-fdbffc9b8f67?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "باقة العروس الملكية",
    category: "bouquets",
    imageUrl:
      "https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "أشهى المأكولات لحفلكم",
    category: "catering",
    imageUrl:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    title: "لقطات عفوية لا تُنسى",
    category: "photography",
    imageUrl:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    title: "ديكورات رومانسية للقاعة",
    category: "venue",
    imageUrl:
      "https://images.unsplash.com/photo-1670529776180-60e4132ab90c?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    title: "زفاف هادئ على الشاطئ",
    category: "photography",
    imageUrl:
      "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    title: "تنسيق طاولات الضيوف",
    category: "venue",
    imageUrl:
      "https://images.unsplash.com/photo-1524824267900-2fa9cbf7a506?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredWorkItems = useMemo(() => {
    if (activeFilter === "all") return workItemsData;

    return workItemsData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const getCategoryName = (categoryId) => {
    const category = workCategories.find((cat) => cat.id === categoryId);
    return category ? category.name : "";
  };

  return (
    <div className="bg-rose-50 min-h-screen flex flex-col py-20">
      <HeroSection
        backgroundImage="https://plus.unsplash.com/premium_photo-1673569490592-fdbffc9b8f67?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        title="معرض أعمالنا"
        description="شاهدوا إبداعاتنا في تنظيم أسعد لحظاتكم. نستعرض هنا مجموعة من حفلات الزفاف والفعاليات التي تشرفنا بتنظيمها."
      />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {workCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`cursor-pointer px-6 py-3 rounded-lg font-semibold text-sm md:text-base transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-opacity-50
                ${
                  activeFilter === category.id
                    ? "bg-pink-500 text-white shadow-lg ring-pink-500"
                    : "bg-white text-gray-700 hover:bg-pink-100 hover:text-pink-600 shadow-md ring-pink-300"
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredWorkItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredWorkItems.map((item) => (
              <WorkItemCard
                key={item.id}
                title={item.title}
                imageUrl={item.imageUrl}
                categoryName={getCategoryName(item.category)}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-xl py-10">
            لا توجد أعمال في هذا التصنيف حالياً.
          </p>
        )}
      </main>
    </div>
  );
};

export default Portfolio;
