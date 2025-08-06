import React from "react";

const BlogSection = ({ title, center }) => {
  const imageUrl =
    "https://res.cloudinary.com/dcbnfague/image/upload/v1746969314/483d3ea453c0901f7cc1c347638fffa8e470725c_az6udt.jpg";

  return (
    <div className="py-12 md:py-20">
      {" "}
      <div className="container  mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className={`text-4xl md:text-5xl font-black mb-10 md:mb-16 text-gray-800 ${
            center ? "text-center" : ""
          }`}
        >
          {title}
        </h2>

        <div className="flex flex-col md:flex-row mb-6">
          <div className="w-full md:w-3/5 lg:w-2/3 p-6 md:p-8 text-right flex flex-col justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-gray-800">
                أنواع وخامات خواتم الزواج
              </h3>
              <p className="text-gray-900 leading-relaxed md:text-lg mb-6 md:pe-32">
                تصميمات الخواتم الملهمة للعروس عندما يتعلق الأمر بحفلات الزفاف،
                فإن خاتم الزواج يمثل رمز الحب والارتباط الأبدي بين الزوجين.
                وبالتالي، فإن اختيار تصميم الخاتم المثالي يعد من أهم القرارات
                التي تتخذها العروس. وفي هذا المقال، سنستعرض مجموعة من تصميمات
                الخواتم الملهمة للعروس، مع تقديم نصائح حول كيفية اختيار الخاتم
                الذي يتناسب مع شخصيتك وأسلوبك. أهمية اختيار خاتم الزواجيُعتبر
                خاتم الزواج من العناصر الأساسية في كل حفل زفاف.
              </p>
            </div>
            <div className="mt-auto md:mt-0">
              <a
                href="#read-more-article"
                className="inline-block bg-pink-200 text-pink-700 font-semibold py-3 px-8 rounded-lg hover:bg-pink-300 transition-colors duration-200 ease-in-out"
              >
                قراءة المزيد من هنا
              </a>
            </div>
          </div>
          <div className="w-full md:w-2/5 lg:w-1/3 rounded-2xl overflow-hidden">
            <img
              src={imageUrl}
              alt="خاتم زواج على وردة بيضاء"
              className="w-full h-64 md:h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSection;
