import React, { useState, useEffect } from "react";
import axios from "axios";
import { TbArrowsShuffle } from "react-icons/tb";
import Spinner from "../../../components/Spinner";

const OrderCard = ({ order }) => {
  // Helper for status styles
  const getStatusStyles = (status) => {
    switch (status) {
      case "pending":
        return {
          text: "قيد الانتظار",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-700",
          borderColor: "border-yellow-500",
        };
      case "confirmed":
        return {
          text: "مقبول",
          bgColor: "bg-green-100",
          textColor: "text-green-700",
          borderColor: "border-green-500",
        };
      case "cancelled":
        return {
          text: "مرفوض",
          bgColor: "bg-red-100",
          textColor: "text-red-700",
          borderColor: "border-red-500",
        };
      case "completed":
        return {
          text: "مكتمل",
          bgColor: "bg-blue-100",
          textColor: "text-blue-700",
          borderColor: "border-blue-500",
        };
      default:
        return {
          text: status,
          bgColor: "bg-gray-100",
          textColor: "text-gray-700",
          borderColor: "border-gray-500",
        };
    }
  };

  const statusStyle = getStatusStyles(order.status);
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("ar-EG");
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800">
            {order.service?.title || "خدمة غير معروفة"}
          </h3>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${statusStyle.bgColor} ${statusStyle.textColor} border ${statusStyle.borderColor}`}
          >
            {statusStyle.text}
          </span>
        </div>

        <div className="mb-4">
          <img
            src={order.service?.images?.[0]}
            alt={order.service?.title || "Service"}
            className="w-full h-48 object-cover rounded-md"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="text-gray-600">
            <span className="font-semibold">السعر:</span> {order.price}
          </div>
          <div className="text-gray-600">
            <span className="font-semibold">تاريخ الحجز:</span>{" "}
            {formatDate(order.bookingDate)}
          </div>
          <div className="text-gray-600">
            <span className="font-semibold">مزود الخدمة:</span>{" "}
            {order.provider?.name || "غير معروف"}
          </div>
          <div className="text-gray-600">
            <span className="font-semibold">رقم الهاتف:</span>{" "}
            {order.provider?.phone || "غير متوفر"}
          </div>
        </div>

        <div className="text-gray-600 text-sm mt-2">
          <span className="font-semibold">تاريخ الطلب:</span>{" "}
          {formatDate(order.createdAt)}
        </div>
      </div>
    </div>
  );
};

const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserBookings = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const response = await axios.get("/api/bookings", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrders(response.data?.bookings || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError("حدث خطأ أثناء تحميل الطلبات. يرجى المحاولة مرة أخرى.");
        setLoading(false);
      }
    };

    fetchUserBookings();
  }, []);

  // Filter orders based on status
  const pendingOrders = orders?.filter((order) => order.status === "pending");
  const confirmedOrders = orders?.filter((order) => order.status === "confirmed");
  const completedOrders = orders?.filter((order) => order.status === "completed");
  const cancelledOrders = orders?.filter((order) => order.status === "cancelled");

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-center"
        role="alert"
      >
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold mb-6">طلباتي</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-600">لا توجد طلبات حتى الآن.</p>
        </div>
      ) : (
        <>
          {/* Pending Orders */}
          {pendingOrders.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <TbArrowsShuffle size={24} className="ml-2 text-yellow-500" />
                قيد الانتظار
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pendingOrders.map((order) => (
                  <OrderCard key={order._id} order={order} />
                ))}
              </div>
            </div>
          )}

          {/* Confirmed Orders */}
          {confirmedOrders.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <TbArrowsShuffle size={24} className="ml-2 text-green-500" />
                مقبولة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {confirmedOrders.map((order) => (
                  <OrderCard key={order._id} order={order} />
                ))}
              </div>
            </div>
          )}

          {/* Completed Orders */}
          {completedOrders.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <TbArrowsShuffle size={24} className="ml-2 text-blue-500" />
                مكتملة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedOrders.map((order) => (
                  <OrderCard key={order._id} order={order} />
                ))}
              </div>
            </div>
          )}

          {/* Cancelled Orders */}
          {cancelledOrders.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <TbArrowsShuffle size={24} className="ml-2 text-red-500" />
                مرفوضة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cancelledOrders.map((order) => (
                  <OrderCard key={order._id} order={order} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UserOrders;