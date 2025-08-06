import React from "react";

const WorkItemCard = ({ title, imageUrl, categoryName }) => {
  return (
    <div className="group bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {categoryName && (
          <span className="absolute top-3 right-3 bg-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            {categoryName}
          </span>
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="text-lg font-bold text-gray-800 group-hover:text-pink-600 transition-colors duration-300">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default WorkItemCard;
