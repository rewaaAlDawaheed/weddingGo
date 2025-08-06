import React, { useState, useEffect } from "react";
import axios from "axios";
import OrderCard from "./OrderCard";
import { TbArrowsShuffle } from "react-icons/tb";
// import { useUser } from "../../../components/UserContext";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // const { user } = useUser();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const response = await axios.get("/api/bookings", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrders(response.data?.bookings || []);
        console.log("response.data?.bookings: ", response.data?.bookings);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError("حدث خطأ أثناء تحميل الطلبات. يرجى المحاولة مرة أخرى.");
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleAcceptOrder = async (orderId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/bookings/${orderId}`,
        { status: "confirmed" },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? { ...order, status: "confirmed" } : order
        )
      );
    } catch (err) {
      console.error("Error accepting booking:", err);
      setError("حدث خطأ أثناء قبول الطلب. يرجى المحاولة مرة أخرى.");
    }
  };

  const handleRejectOrder = async (orderId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/bookings/${orderId}`,
        { status: "cancelled" },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? { ...order, status: "cancelled" } : order
        )
      );
    } catch (err) {
      console.error("Error rejecting booking:", err);
      setError("حدث خطأ أثناء رفض الطلب. يرجى المحاولة مرة أخرى.");
    }
  };

  // Filter orders based on user type and status
  const pendingOrders = orders?.filter((order) => order.status === "pending");
  const otherOrders = orders
    .filter((order) => order.status !== "pending")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Sort others by date

  return (
    <div className="space-y-8">
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-600"></div>
        </div>
      ) : error ? (
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-center"
          role="alert"
        >
          <span className="block sm:inline">{error}</span>
        </div>
      ) : (
        <>
          {/* Section for pending Orders */}
          {pendingOrders.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <TbArrowsShuffle size={28} className="ml-3 text-pink-600" />
                طلبات جديدة (بحاجة لمراجعة)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pendingOrders.map((order) => (
                  <OrderCard
                    key={order._id}
                    order={order}
                    onAccept={handleAcceptOrder}
                    onReject={handleRejectOrder}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Section for Other Orders */}
          {otherOrders.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mt-12 mb-6 flex items-center">
                <TbArrowsShuffle size={28} className="ml-3 text-gray-500" />
                الطلبات المعالجة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherOrders.map((order) => (
                  <OrderCard
                    key={order._id}
                    order={order}
                    onAccept={handleAcceptOrder}
                    onReject={handleRejectOrder}
                  />
                ))}
              </div>
            </div>
          )}

          {orders.length === 0 && (
            <p className="text-gray-500 text-center py-10 text-lg">
              لا توجد طلبات حالياً.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Orders;
