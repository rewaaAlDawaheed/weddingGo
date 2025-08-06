import React from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar, FaRegStar, FaArrowLeft } from "react-icons/fa";

const ServicesCard = ({
  _id,
  imageUrl,
  title,
  description,
  price,
  rating,
  numReviews,
}) => {
  // Use the actual link to the service detail page
  const serviceLink = `/services/${_id}`;

  return (
    <Link
      to={serviceLink}
      className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col font-cairo h-full"
    >
      {/* Image */}
      <div className="w-full h-52 overflow-hidden">
        {" "}
        {/* Fixed height for consistency */}
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-4 text-right flex-grow flex flex-col">
        <div className="flex items-center justify-end mb-2">
          {rating ? (
            <>
              <span className="text-gray-600 text-sm ml-1">
                {rating.toFixed(1)} {numReviews && `(${numReviews})`}
              </span>
              <div className="flex ml-1">
                {[...Array(5)].map((_, index) => {
                  const starValue = index + 1;
                  return starValue <= Math.round(rating) ? (
                    <FaStar key={index} className="text-yellow-400 text-sm" />
                  ) : (
                    <FaRegStar key={index} className="text-gray-300 text-sm" />
                  );
                })}
              </div>
            </>
          ) : (
            <span className="text-gray-500 text-sm">لا توجد تقييمات</span>
          )}
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-1">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-3 flex-grow">
          {description && description.length > 100
            ? `${description.substring(0, 100)}...`
            : description}
        </p>

        {/* Price and Action Button */}
        <div className="mt-auto flex justify-between items-center pt-2 border-t border-gray-100">
          <span className="text-xl font-bold text-gray-800">${price}</span>
          <div
            className="text-gray-700 hover:text-pink-600 p-2 rounded-full transition-colors"
            aria-label={`View details for ${title}`}
          >
            <FaArrowLeft className="w-5 h-5 text-gray-600" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServicesCard;
