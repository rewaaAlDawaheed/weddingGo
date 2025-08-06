import React, { useState, useMemo, useEffect } from "react";
import { FiArrowLeft, FiShoppingCart, FiTag } from "react-icons/fi";
import CartItem from "../components/cart/CartItem";
import PaymentForm from "../components/cart/PaymentForm";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Load cart items from localStorage when component mounts
    const savedCartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCartItems);
  }, []);

  const handleRemoveItem = (uniqueId) => {
    setCartItems((prevItems) => {
      const updatedItems = prevItems.filter((item) => item.uniqueId !== uniqueId);
      // Update localStorage when removing items
      localStorage.setItem("cartItems", JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
  }, [cartItems]);

  const tax = 15;
  const taxAmount = useMemo(() => {
    return (subtotal * tax) / 100;
  }, [subtotal, tax]);

  const total = useMemo(() => {
    return subtotal + taxAmount;
  }, [subtotal, taxAmount]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-700 mb-8 text-center">
        سلة التسوق
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-lg">
          <FiShoppingCart size={64} className="mx-auto text-gray-400 mb-6" />
          <p className="text-xl text-gray-600 mb-4">
            سلة التسوق الخاصة بك فارغة.
          </p>
          <a
            href="/services" // Link to services or products page
            className="inline-flex items-center bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors"
          >
            الاستمرار في التصفح <FiArrowLeft size={20} className="mr-2" />
          </a>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List - Col Span 2 */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-xl">
            <div className="flex justify-between items-center mb-6 pb-3 border-b">
              <h2 className="text-xl font-semibold text-gray-700">
                الحجوزات ({cartItems.length})
              </h2>
            </div>

            {/* Header for cart items - visible on larger screens */}
            <div className="hidden sm:grid grid-cols-12 gap-4 pb-2 mb-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-5">الخدمة</div>
              <div className="col-span-2 text-center">تاريخ الحجز</div>
              <div className="col-span-3 text-center">سعر الحجز</div>
              <div className="col-span-2 text-center">إجراء</div>
            </div>

            {cartItems.map((item) => (
              <CartItem key={item.uniqueId} item={item} onRemove={handleRemoveItem} />
            ))}

            {/* Summary Section */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center text-gray-700 mb-2">
                <span>المجموع الفرعي:</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600 mb-2">
                <span>ضريبة ({tax}%):</span>
                <span className="font-semibold">+ ${taxAmount.toFixed(2)}</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center text-xl font-bold text-gray-800">
                <span>الإجمالي:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 text-left">
              <a
                href="/services"
                className="inline-flex items-center text-pink-600 hover:text-pink-700 font-semibold group transition-colors"
              >
                <FiArrowLeft
                  size={20}
                  className="ml-2 transform group-hover:translate-x-[4px] transition-transform duration-300"
                />
                الاستمرار في التصفح
              </a>
            </div>
          </div>

          {/* Payment Form - Col Span 1 */}
          <div className="lg:col-span-1">
            <PaymentForm setCartItems={setCartItems} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
