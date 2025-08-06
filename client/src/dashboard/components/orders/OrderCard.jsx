import React from "react";
import {
  FiCalendar,
  FiUser,
  FiPhone,
  FiCheck,
  FiX,
  FiPackage,
  FiDollarSign,
} from "react-icons/fi"; // Import all status icons
import { getStatusStyles } from "./statusStyles";

const InfoItem = ({ icon, text, label }) => (
  <div className="flex items-center text-gray-600 text-sm mb-2">
    {React.cloneElement(icon, { className: "ml-2 text-pink-500", size: 18 })}
    <span className="font-medium">{label}:</span>
    <span className="mr-1">{text}</span>
  </div>
);

const OrderCard = ({ order, onAccept, onReject }) => {
  // Map the status from the API to the status used in the UI
  const statusStyle = getStatusStyles(order.status);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-[1.02] transition-transform duration-300 ease-in-out">
      <img
        src={order.service?.images?.[0]}
        alt={order.service?.title || "Service"}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800 leading-tight flex items-center">
            <FiPackage size={22} className="ml-2 text-pink-600" />
            {order.service?.title || "خدمة غير معروفة"}
          </h3>
          <span className="text-lg font-semibold text-pink-600">
            <FiDollarSign className="inline-block" /> {order.price || 0}
          </span>
        </div>

        <div
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-4 ${statusStyle.bgColor} ${statusStyle.textColor} border ${statusStyle.borderColor}`}
        >
          {statusStyle.icon}
          {statusStyle.text}
        </div>

        <InfoItem
          icon={<FiUser />}
          label="العميل"
          text={order.user?.name || "غير معروف"}
        />
        <InfoItem
          icon={<FiPhone />}
          label="الهاتف"
          text={order.user?.phone || "غير متوفر"}
        />
        <InfoItem
          icon={<FiCalendar />}
          label="تاريخ الحجز"
          text={
            order.bookingDate
              ? new Date(order.bookingDate).toLocaleDateString("ar")
              : "غير محدد"
          }
        />

        {order.status === "pending" && (
          <div className="mt-6 pt-4 border-t border-gray-200 flex space-x-3">
            <button
              onClick={() => onAccept(order._id)}
              className="cursor-pointer flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-150 ease-in-out flex items-center justify-center"
            >
              <FiCheck size={20} className="ml-2" />
              قبول
            </button>
            <button
              onClick={() => onReject(order._id)}
              className="cursor-pointer flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-150 ease-in-out flex items-center justify-center"
            >
              <FiX size={20} className="ml-2" />
              رفض
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCard;
