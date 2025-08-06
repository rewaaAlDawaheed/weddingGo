import React, { useState } from "react";
import axios from "axios";

const PaymentForm = ({ setCartItems }) => {
  const [cardDetails, setCardDetails] = useState({
    nameOnCard: "",
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };
  console.log(JSON.parse(localStorage.getItem("cartItems")));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Get cart items from localStorage
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

      if (cartItems.length === 0) {
        setError("سلة التسوق فارغة");
        setIsLoading(false);
        return;
      }

      // Get user ID from localStorage (assuming user is logged in)
      const userData = JSON.parse(localStorage.getItem("user"));
      const userId = userData?.id;

      if (!userId) {
        setError("يرجى تسجيل الدخول لإتمام عملية الحجز");
        setIsLoading(false);
        return;
      }

      // Create bookings for each cart item
      const bookingPromises = cartItems.map(async (item) => {
        const bookingData = {
          userId: userId,
          serviceId: item.id,
          providerId: item.providerId,
          bookingDate: item.bookingDate,
          bookingDay: item.bookingDay,
          price: item.price,
          userName: cardDetails.nameOnCard,
        };
        const response = await axios.post("/api/bookings", bookingData);
        return response.data;
      });
      // Wait for all booking requests to complete
      await Promise.all(bookingPromises);
      alert("تم الدفع بنجاح! شكراً لك.");
      // Clear cart in both state and localStorage
      setCartItems([]);
      localStorage.removeItem("cartItems");
      setIsLoading(false);
    } catch (error) {
      console.error("Error creating bookings:", error);
      setError(error.response?.data?.message || "حدث خطأ أثناء إنشاء الحجز");
      setIsLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 12 }, (_, i) => currentYear + i);
  const months = [
    { value: "01", label: "يناير (01)" },
    { value: "02", label: "فبراير (02)" },
    { value: "03", label: "مارس (03)" },
    { value: "04", label: "أبريل (04)" },
    { value: "05", label: "مايو (05)" },
    { value: "06", label: "يونيو (06)" },
    { value: "07", label: "يوليو (07)" },
    { value: "08", label: "أغسطس (08)" },
    { value: "09", label: "سبتمبر (09)" },
    { value: "10", label: "أكتوبر (10)" },
    { value: "11", label: "نوفمبر (11)" },
    { value: "12", label: "ديسمبر (12)" },
  ];

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">معلومات الدفع</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="nameOnCard"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            الاسم كما في البطاقة
          </label>
          <input
            type="text"
            name="nameOnCard"
            id="nameOnCard"
            value={cardDetails.nameOnCard}
            onChange={handleInputChange}
            className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            required
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="cardNumber"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            رقم البطاقة
          </label>
          <input
            type="text"
            name="cardNumber"
            id="cardNumber"
            placeholder="**** **** **** 5642"
            value={cardDetails.cardNumber}
            onChange={handleInputChange}
            className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            required
          />
        </div>
        <div className="grid items-center grid-cols-3 gap-4 mb-4">
          <div>
            <label
              htmlFor="expiryMonth"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              تاريخ الإنتهاء
            </label>
            <select
              name="expiryMonth"
              id="expiryMonth"
              value={cardDetails.expiryMonth}
              onChange={handleInputChange}
              className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              required
            >
              <option value="">الشهر</option>
              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>
          <div className="self-end">
            <select
              name="expiryYear"
              id="expiryYear"
              value={cardDetails.expiryYear}
              onChange={handleInputChange}
              className="mt-1 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              required
            >
              <option value="">السنة</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="cvv"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              CVV
            </label>
            <input
              type="text"
              name="cvv"
              id="cvv"
              value={cardDetails.cvv}
              onChange={handleInputChange}
              className="mt-2 block w-full bg-gray-50 border-gray-300 rounded-md shadow-sm py-2.5 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              required
            />
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="cursor-pointer w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 disabled:opacity-70"
        >
          {isLoading ? "جاري المعالجة..." : "تأكيد الدفع"}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
