import React from "react";

const LoadingSpinner = ({ message = "جاري التحميل..." }) => {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="text-gray-500">{message}</div>
    </div>
  );
};

export default LoadingSpinner;