import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import {
  FaRegCalendarAlt,
  FaShoppingBag,
  FaStar,
  FaRegStar,
} from "react-icons/fa"; // Shopping bag icon
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BiPhone } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { ar } from "date-fns/locale";
import { useUser } from "../UserContext";

const ServiceDetailHero = ({
  uniqueId,
  id,
  name,
  mainImageUrl,
  thumbnailImages,
  price,
  currency,
  bookingDate,
  type,
  location,
  provider,
  description,
  averageRating,
  numReviews,
}) => {
  const { user } = useUser();
  const [selectedImage, setSelectedImage] = useState(mainImageUrl);
  const [selectedDate, setSelectedDate] = useState(
    new Date(new Date().setDate(new Date().getDate() + 1))
  );
  let mainSliderRef = useRef(null);
  let navSliderRef = useRef(null);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    setSelectedImage(mainImageUrl);
  }, [mainImageUrl]);

  useEffect(() => {
    if (bookingDate) {
      setSelectedDate(new Date(bookingDate));
    }
  }, [bookingDate]);

  const handleAddToCart = () => {
    if (!user) return alert("يجب عليك تسجيل الدخول أولاً.");
    if (user.userType === "provider")
      return alert("لا يمكنك حجز خدمة من حساب مقدم الخدمة.");
    if (!selectedDate) return alert("يجب اختيار تاريخ الحجز.");

    const cartItem = {
      uniqueId,
      id: id,
      providerId: provider._id,
      name,
      location,
      imageUrl: mainImageUrl,
      bookingDate: selectedDate ? format(selectedDate, "yyyy/MM/dd") : "N/A",
      bookingDay: selectedDate
        ? format(selectedDate, "EEEE", { locale: ar })
        : "N/A",
      price: parseFloat(price),
      type,
    };

    try {
      const existingCart = JSON.parse(localStorage.getItem("cartItems")) || [];
      // Check if item already exists to prevent duplicates, or update quantity if applicable
      const itemExists = existingCart.find(
        (item) =>
          item.id === cartItem.id && item.bookingDate === cartItem.bookingDate
      );

      if (itemExists)
        return alert("هذه الخدمة بتاريخ الحجز المحدد موجودة بالفعل في السلة.");

      const updatedCart = [...existingCart, cartItem];
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
      alert("تمت إضافة الخدمة إلى سلة التسوق بنجاح!");
      navigate("/cart"); // Navigate to cart page after adding
    } catch (error) {
      console.error("Failed to add item to cart:", error);
      alert("حدث خطأ أثناء إضافة الخدمة إلى السلة.");
    }
  };
  const slickSettingsThumbs = {
    slidesToShow: 4,
    asNavFor: mainSliderRef.current,
    centerMode: false,
    focusOnSelect: true,
    swipeToSlide: true,
    rtl: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 640, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };
  const serviceTypes = [
    { text: "حجز القاعات", value: "hallBooking" },
    { text: "التصوير والفيديو", value: "photographyVideo" },
    { text: "الزفة والموسيقى", value: "musicProcession" },
    { text: "الديكور والكوشة", value: "decoration" },
    { text: "تنظيم الحفل", value: "eventOrganization" },
    { text: "توزيعات الزفاف", value: "weddingFavors" },
  ];

  return (
    <div className="mb-20">
      <div className="mb-6 text-gray-600 text-lg">
        <Link to="/" className="hover:text-pink-600">
          الرئيسية
        </Link>
        {" / "}
        <Link to={`/services/${type}`} className="hover:text-pink-600">
          {serviceTypes.find((data) => data.value === type)?.text}
        </Link>
        {" / "}
        <span className="text-pink-700 font-medium"> {name}</span>
      </div>
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8"
        dir="rtl"
      >
        {/* Image Gallery - Left side on LTR, Right on RTL */}
        <div className="lg:col-span-8 md:col-span-3">
          {/* Main Image */}
          <div className="mb-4 overflow-hidden rounded-2xl shadow-lg">
            <img
              src={selectedImage}
              alt={`Selected view of ${name}`}
              className="w-full h-auto md:h-[20rem] lg:h-[26rem] object-cover transition-opacity duration-300"
            />
          </div>

          {/* Thumbnail Slider */}
          {thumbnailImages && thumbnailImages.length > 1 && (
            <Slider
              {...slickSettingsThumbs}
              ref={(slider) => (navSliderRef.current = slider)}
            >
              {thumbnailImages.map((imgUrl, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(imgUrl)}
                  className="px-1 mt-1 md:px-2 cursor-pointer outline-none"
                >
                  <img
                    src={imgUrl}
                    alt={`${name} thumbnail ${index + 1}`}
                    className={`w-full h-20 md:h-24 object-cover rounded-lg transition-all duration-200 ease-in-out ${
                      selectedImage === imgUrl
                        ? "ring-2 ring-pink-500 ring-offset-2"
                        : "hover:opacity-80"
                    }`}
                  />
                </div>
              ))}
            </Slider>
          )}
          <div className="py-12 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {averageRating ? (
                  <>
                    <div className="flex ml-2">
                      {[...Array(5)].map((_, index) => {
                        const starValue = index + 1;
                        return starValue <= Math.round(averageRating) ? (
                          <FaStar key={index} className="text-yellow-400" />
                        ) : (
                          <FaRegStar key={index} className="text-gray-300" />
                        );
                      })}
                    </div>
                    <span className="text-gray-600">
                      {averageRating.toFixed(1)}{" "}
                      {numReviews && `(${numReviews} تقييم)`}
                    </span>
                  </>
                ) : (
                  <span className="text-gray-500">لا توجد تقييمات</span>
                )}
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4">التفاصيل:</h2>
            <p className="text-gray-700 leading-relaxed">{description}</p>
          </div>
        </div>
        <div className="lg:col-span-4 md:col-span-3">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl text-right h-full flex flex-col">
            <h2 className="text-3xl text-center font-bold text-gray-800 mb-6">
              تأكيد الحجز
            </h2>
            <div className="space-y-3 mb-6">
              <p>
                <strong className="font-semibold text-gray-700">السعر:</strong>{" "}
                {price} {currency}
              </p>
              {type === "hallBooking" && location && (
                <p className="text-gray-700 leading-relaxed mt-2">
                  <strong>الموقع:</strong> {location}
                </p>
              )}
              <p>
                <strong className="font-semibold text-gray-700">اليوم:</strong>{" "}
                {selectedDate
                  ? format(selectedDate, "EEEE", { locale: ar })
                  : "لم يتم التحديد"}
              </p>
              <p>
                <strong className="font-semibold text-gray-700">
                  التاريخ:
                </strong>{" "}
                {selectedDate
                  ? format(selectedDate, "PPP", { locale: ar })
                  : "لم يتم التحديد"}
              </p>
              <div className="mt-4">
                <h3 className="font-semibold text-gray-700 mb-2">
                  اختر تاريخ الحجز:
                </h3>
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  showOutsideDays
                  className=" rounded-lg p-2 shadow-sm"
                  dir="rtl"
                  locale={ar}
                />
              </div>
              {provider && (
                <div className="mt-2">
                  <h3 className="font-semibold text-gray-700 mb-2">
                    مقدم الخدمة:
                  </h3>
                  <div className="flex items-center">
                    <img
                      src={provider.profilePic || "/default-avatar.svg"}
                      alt={provider.name}
                      className="w-12 h-12 rounded-full me-2 object-cover"
                    />
                    <div>
                      <p className="text-md font-medium text-gray-800">
                        {provider.name}
                      </p>
                      {provider.phone && (
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <BiPhone /> {provider.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-auto">
              <button
                onClick={handleAddToCart}
                className="cursor-pointer w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center text-lg transition-colors"
              >
                <FaShoppingBag />
                <span className="ms-2">الحجز الآن</span>
              </button>
              <p className="text-xs text-gray-500 mt-3 text-center">
                لحجز موعد لمعاينة القاعة أو للاستفسارات،
                <br /> يرجى التواصل عبر واتساب.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailHero;
