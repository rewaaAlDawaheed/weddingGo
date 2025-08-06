import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "hallBooking",
    title: "حجز القاعات",
    image:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952219/5321f5e7156332436c4c139c71207f9f17589112_jm9zpe.jpg",
  },
  {
    id: "photographyVideo",
    title: "التصوير والفيديو",
    image:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952217/564a8fd40adfb535bad9e0f4e9f2f5be0fc2fb6f_zxphrj.jpg",
  },
  {
    id: "musicProcession",
    title: "الزفة والموسيقى",
    image:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952218/ad049496f32b3936b5983716675bac0185685b19_kzjqis.jpg",
  },
  {
    id: "decoration",
    title: "الديكور والكوشة",
    image:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952218/59fbd707365a2118fa9e888d839b2bc81a972220_nhicec.jpg",
  },
  {
    id: "eventOrganization",
    title: "تنظيم الحفل",
    image:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952218/e64cbaa01e672f18d4c50e860f5cf3406e3b91c7_d5mblj.jpg",
  },
  {
    id: "weddingFavors",
    title: "توزيعات الزفاف",
    image:
      "https://res.cloudinary.com/dcbnfague/image/upload/v1746952219/30e8d9277e820b5bd0359a1327159dca3866d663_qm0gdy.jpg",
  },
];


export default function ServicesSection() {
  return (
    <section className="md:py-20 py-16 bg-pink-100">
      <div className="container  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            خدماتنا
          </h2>
          <p className="text-lg text-gray-600">
            نقدم لكم أفضل الخدمات لأفضل يوم
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link to={`/services/${service.id}`} key={index}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 h-full flex flex-col">
                <div className="h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center flex-grow flex flex-col justify-center">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {service.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
