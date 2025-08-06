import React, { useState, useEffect } from "react";
import { FiChevronLeft } from "react-icons/fi";
import axios from "axios";

const serviceTypes = [
  { label: "حجز القاعات", value: "hallBooking" },
  { label: "التصوير والفيديو", value: "photographyVideo" },
  { label: "الزفة والموسيقى", value: "musicProcession" },
  { label: "الديكور والكوشة", value: "decoration" },
  { label: "تنظيم الحفل", value: "eventOrganization" },
  { label: "توزيعات الزفاف", value: "weddingFavors" },
];

const ServiceItem = ({ title, description, price, images, type }) => (
  <div className="flex flex-wrap gap-4 items-center p-4 border-b border-gray-200 last:border-b-0 hover:bg-rose-50 transition-colors duration-150 ease-in-out">
    <img
      src={images[0] || "/default-service.jpg"}
      alt={title}
      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg shadow-sm ml-4"
    />
    <div className="flex-grow">
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed block mb-1">
        {description}
      </p>
      <span>{serviceTypes.find(({ value }) => value === type).label}</span>
    </div>
    <div className="flex gap-2 items-center ml-4 min-w-[80px] text-left">
      <span className="text-xl font-bold text-pink-600 mb-1">{price} $</span>
      <button
        aria-label={`Details for ${title}`}
        className="cursor-pointer text-gray-500 hover:text-pink-600"
      >
        <FiChevronLeft size={24} />
      </button>
    </div>
  </div>
);

const CurrentServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const token = localStorage.getItem("token");
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const res = await axios.get("/api/services/provider", config);
        setServices(res.data.services);
      } catch (err) {
        console.log("err.response: ", err.response);
        setError(err.response?.data?.message || "فشل في تحميل الخدمات");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">
        الخدمات الحالية
      </h2>

      {error && (
        <div className="text-red-500 text-sm mb-4 text-right">{error}</div>
      )}

      {loading ? (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500 mx-auto"></div>
        </div>
      ) : services?.length > 0 ? (
        <div className="space-y-0">
          {services.map((service) => (
            <ServiceItem
              key={service._id}
              title={service.title}
              description={service.description}
              price={service.price}
              images={service.images}
              type={service.type}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-4">
          لا توجد خدمات مضافة حالياً.
        </p>
      )}
    </div>
  );
};

export default CurrentServices;
