import React from "react";
import { FiMapPin, FiX } from "react-icons/fi";

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="grid grid-cols-12 items-center gap-4 py-4 border-b border-gray-200 last:border-b-0">
      {/* Image and Name/Location - Col Span 5/12 */}
      <div className="col-span-12 sm:col-span-5 flex items-center">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-16 h-16 rounded-lg object-cover ml-4 shadow-sm"
        />
        <div>
          <h3 className="font-semibold text-gray-800 text-md">{item.name}</h3>
          <div className="flex items-center text-xs text-gray-500 mt-1">
            <FiMapPin size={12} className="ml-1" />
            {item.location}
          </div>
        </div>
      </div>

      {/* Booking Date - Col Span 2/12 */}
      <div className="col-span-4 sm:col-span-2 text-center text-sm text-gray-700">
        <p className="font-medium">{item.bookingDay}</p>
        <p className="text-xs text-gray-500">{item.bookingDate}</p>
      </div>

      {/* Price - Col Span 3/12 */}
      <div className="col-span-4 sm:col-span-3 text-center text-sm text-gray-700">
        <p className="font-bold text-pink-600 text-md">${item.price}</p>
      </div>

      {/* Remove Button - Col Span 2/12 */}
      <div className="col-span-4 sm:col-span-2 flex justify-end sm:justify-center">
        <button
          onClick={() => onRemove(item.uniqueId)}
          className="cursor-pointer text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
          aria-label={`إزالة ${item.name}`}
        >
          <FiX size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
