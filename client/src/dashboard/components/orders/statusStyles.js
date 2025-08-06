import {
  FiCheckCircle,
  FiCheckSquare,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

// Helper for status styles
export const getStatusStyles = (status) => {
  switch (status) {
    case "pending":
      return {
        text: "قيد الانتظار",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-700",
        borderColor: "border-yellow-500",
        icon: FiClock({ className: "ml-1", size: 16 }),
      };
    case "confirmed":
      return {
        text: "مقبول",
        bgColor: "bg-green-100",
        textColor: "text-green-700",
        borderColor: "border-green-500",
        icon: FiCheckCircle({ className: "ml-1", size: 16 }),
      };
    case "cancelled":
      return {
        text: "مرفوض",
        bgColor: "bg-red-100",
        textColor: "text-red-700",
        borderColor: "border-red-500",
        icon: FiXCircle({ className: "ml-1", size: 16 }),
      };
    case "completed":
      return {
        text: "مكتمل",
        bgColor: "bg-blue-100",
        textColor: "text-blue-700",
        borderColor: "border-blue-500",
        icon: FiCheckSquare({ className: "ml-1", size: 16 }),
      };
    default:
      return {
        text: status,
        bgColor: "bg-gray-100",
        textColor: "text-gray-700",
        borderColor: "border-gray-500",
        icon: null,
      };
  }
};
