import React, { useState } from "react";
import { MdClose } from "react-icons/md";

const workImages = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dcbnfague/image/upload/v1746961588/480b0d839f32dd30fc12d2cd9230898df2e19ea6_shhmrt.jpg",
    alt: "Couple on a sunlit boat",
    colSpanDesktop: "lg:col-span-6 md:col-span-5",
    heightClass: "h-80", // e.g., 320px
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dcbnfague/image/upload/v1746961588/b178dae6a78e25305b0e95ba271a319888381bdc_ete7b4.jpg",
    alt: "Bride holding white rose bouquet",
    colSpanDesktop: "lg:col-span-2 md:col-span-3",
    heightClass: "h-80", // e.g., 256px (shorter)
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dcbnfague/image/upload/v1746961587/58a715f8cc803567e83b94d2543bb0344b7150f5_lym5na.jpg",
    alt: "Couple embracing in a golden field",
    colSpanDesktop: "lg:col-span-2 md:col-span-3",
    heightClass: "h-80",
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/dcbnfague/image/upload/v1746961589/8bb60b6379c5fb603b88e490e72229882398f2fd_g0fw0x.jpg",
    alt: "Close-up of groom's suit and boutonniere",
    colSpanDesktop: "lg:col-span-2 md:col-span-3",
    heightClass: "h-72", // e.g., 288px
  },
  {
    id: 5,
    src: "https://res.cloudinary.com/dcbnfague/image/upload/v1746961588/cf5925ba1e5ad044b9be23cf722daa478f77ecbf_nlkhel.jpg",
    alt: "Couple dancing under string lights at reception",
    colSpanDesktop: "lg:col-span-2 md:col-span-3",
    heightClass: "h-72",
  },
  {
    id: 6,
    src: "https://res.cloudinary.com/dcbnfague/image/upload/v1746961588/e4d5e7c529272d018ff3c3bf651b6c76b3d997fe_g9mdo1.jpg",
    alt: "Elegant wedding cake with floral decorations",
    colSpanDesktop: "lg:col-span-6 md:col-span-5",
    heightClass: "h-72",
  },
];

const OurWorkSection = () => {
  const topRowImages = workImages.slice(0, 3);
  const bottomRowImages = workImages.slice(3, 6);

  const [selectedImage, setSelectedImage] = useState(null);

  const openImagePreview = (image) => {
    setSelectedImage(image);
  };

  const closeImagePreview = () => {
    setSelectedImage(null);
  };

  return (
    <section className="py-12 md:pt-28 md:pb-20 bg-white">
      <div className="container mx-auto px-4 ">
        {/* Titles */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
            من أعمالنا
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            شاهد أعمالنا مع أصدقائنا قمنا معاً بأفضل حفلة في حياتهم
          </p>
        </div>

        {/* Image Gallery */}
        <div className="space-y-4 md:space-y-6">
          {/* Top Row */}
          <div className="grid grid-cols-1 lg:grid-cols-10 md:grid-cols-11 gap-4 md:gap-6">
            {topRowImages.map((image) => (
              <div
                key={image.id}
                className={`col-span-full ${image.colSpanDesktop} rounded-xl overflow-hidden shadow-lg h-96 cursor-pointer`}
                onClick={() => openImagePreview(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full h-full object-cover`}
                />
              </div>
            ))}
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-10 md:grid-cols-11 gap-4 md:gap-6">
            {bottomRowImages.map((image) => (
              <div
                key={image.id}
                className={`col-span-full ${image.colSpanDesktop} rounded-xl overflow-hidden shadow-lg h-96 cursor-pointer`}
                onClick={() => openImagePreview(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full h-full object-cover`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* "View More" Button */}
        <div className="text-center mt-8 md:mt-12">
          <button
            type="button"
            className="cursor-pointer bg-custom-pink text-custom-pink-text font-medium py-2.5 px-8 rounded-lg hover:bg-pink-300 transition-colors shadow hover:shadow-md text-base"
          >
            شاهد المزيد من هنا
          </button>
        </div>
      </div>

      {/* Full-screen Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onClick={closeImagePreview}
        >
          <div className="relative max-w-screen-lg max-h-[90vh] p-4">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[90vh] object-contain -m-2"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
            />
            <button
              className="cursor-pointer bg-[#00000065] rounded-md absolute p-2 top-4 right-4 text-white text-2xl font-bold"
              onClick={closeImagePreview}
            >
              <MdClose size={30} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurWorkSection;
