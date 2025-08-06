import React from "react";
import { FiChevronLeft } from "react-icons/fi"; // For "Learn More" button

const ServiceCard = ({ title, icon, description, imageUrl, detailsLink }) => {
  return (
    <div className="group bg-white rounded-xl shadow-xl overflow-hidden flex flex-col h-full transform hover:-translate-y-2 transition-all duration-300 ease-in-out">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-56 bg-pink-100 flex items-center justify-center">
          {icon &&
            React.cloneElement(icon, { size: 64, className: "text-pink-400" })}
        </div>
      )}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4 flex items-center">
          {!imageUrl &&
            icon &&
            React.cloneElement(icon, {
              size: 28,
              className: "text-pink-500 ml-3",
            })}
          <h3 className="text-xl lg:text-2xl font-bold text-gray-800 group-hover:text-pink-600 transition-colors duration-300">
            {title}
          </h3>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-grow">
          {description}
        </p>
        {detailsLink && (
          <a
            href={detailsLink}
            className="inline-flex items-center mt-auto text-pink-600 hover:text-pink-700 font-semibold group transition-colors duration-300"
          >
            اعرف المزيد
            <FiChevronLeft
              size={20}
              className="mr-2 transform group-hover:translate-x-[-4px] transition-transform duration-300"
            />{" "}
            {/* mr-2 for RTL */}
          </a>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;
