import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaStar, FaRegStar, FaUser, FaCamera } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useUser } from "../UserContext";

const StarRating = ({ rating, setRating, editable = false }) => {
  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            type="button"
            key={index}
            className={`${
              editable ? "cursor-pointer" : "cursor-default"
            } text-2xl focus:outline-none transition-colors duration-200`}
            onClick={() => editable && setRating(ratingValue)}
          >
            {ratingValue <= rating ? (
              <FaStar className="text-yellow-400" />
            ) : (
              <FaRegStar className="text-gray-300" />
            )}
          </button>
        );
      })}
    </div>
  );
};

const ReviewCard = ({ review, onDelete, onEdit }) => {
  const { user } = useUser();
  const [showActions, setShowActions] = useState(false);
  const formattedDate = new Date(review.createdAt).toLocaleDateString("ar", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // التحقق مما إذا كان المستخدم الحالي هو صاحب المراجعة
  const isOwner = user && review.user && user.id === review.user._id;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 relative">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
            {review.user?.profilePic ? (
              <img
                src={review.user.profilePic}
                alt={review.user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <FaUser className="text-gray-400 text-2xl" />
            )}
          </div>
          <div className="mr-3">
            <h4 className="font-bold text-gray-800">
              {review.user?.name || "مستخدم"}
            </h4>
            <p className="text-gray-500 text-sm">{formattedDate}</p>
          </div>
        </div>
        <div className="flex items-center">
          <StarRating rating={review.rating} />
          {isOwner && (
            <button
              onClick={() => setShowActions(!showActions)}
              className="px-4 cursor-pointer text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          )}
        </div>
      </div>
      <p className="text-gray-700 mb-4">{review.text}</p>
      {review.images && review.images.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {review.images.map((image, index) => (
            <div
              key={index}
              className="w-20 h-20 rounded-md overflow-hidden border border-gray-200"
            >
              <img
                src={image}
                alt={`صورة ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* قائمة الإجراءات */}
      {showActions && isOwner && (
        <div className="absolute left-6 top-16 bg-white shadow-lg w-36 rounded-md py-2 z-10 border border-gray-200">
          <button
            onClick={() => {
              setShowActions(false);
              onEdit(review);
            }}
            className="block w-full text-right px-4 cursor-pointer py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            تعديل
          </button>
          <button
            onClick={() => {
              setShowActions(false);
              onDelete(review._id);
            }}
            className="block w-full text-right px-4 cursor-pointer py-2 text-sm text-red-600 hover:bg-gray-100"
          >
            حذف
          </button>
        </div>
      )}
    </div>
  );
};

const ReviewForm = ({ serviceId, onReviewAdded }) => {
  const { user } = useUser();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newImages = [];
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;

      try {
        const reader = new FileReader();
        const imagePromise = new Promise((resolve) => {
          reader.onload = (e) => resolve(e.target.result);
        });
        reader.readAsDataURL(file);
        newImages.push(await imagePromise);
      } catch (err) {
        console.error("Error processing image:", err);
      }
    }

    setImages([...images, ...newImages]);
  };

  const removeImage = (index) =>
    setImages(images.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return setError("يجب تسجيل الدخول لإضافة تقييم");

    if (text.trim() === "") return setError("يرجى إدخال نص التقييم");
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "/api/reviews",
        { serviceId, rating, text, images },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setText("");
        setRating(5);
        setImages([]);
        onReviewAdded(response.data.review);
      }
    } catch (err) {
      console.error("Error adding review:", err);
      setError(
        err.response?.data?.message ||
          "حدث خطأ أثناء إضافة التقييم. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-center">
        <p className="text-yellow-700">
          يجب{" "}
          <a href="/login" className="text-pink-600 font-bold hover:underline">
            تسجيل الدخول
          </a>{" "}
          لإضافة تقييم
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-md p-6 mb-6"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-4">أضف تقييمك</h3>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          التقييم
        </label>
        <StarRating rating={rating} setRating={setRating} editable={true} />
      </div>

      <div className="mb-4">
        <label
          htmlFor="reviewText"
          className="block text-gray-700 font-semibold mb-2"
        >
          تعليقك
        </label>
        <textarea
          id="reviewText"
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          placeholder="اكتب تعليقك هنا..."
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          إضافة صور (اختياري)
        </label>
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 h-56 flex flex-col justify-center items-center cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          <FaCamera className="mx-auto text-gray-400 text-2xl mb-2" />
          <p className="text-gray-500">انقر لإضافة صور</p>
        </div>

        {images.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="w-20 h-20 rounded-md overflow-hidden border border-gray-200">
                  <img
                    src={image}
                    alt={`صورة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="cursor-pointer absolute -top-2 -left-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <IoMdClose size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="cursor-pointer bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200 disabled:bg-pink-300"
      >
        {loading ? "جاري الإرسال..." : "إرسال التقييم"}
      </button>
    </form>
  );
};

// مكون تعديل المراجعة
const EditReviewForm = ({ review, onCancel, onReviewUpdated }) => {
  const [rating, setRating] = useState(review.rating);
  const [text, setText] = useState(review.text);
  const [images, setImages] = useState(review.images || []);
  const [newImages, setNewImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newImagesArray = [];
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;

      try {
        const reader = new FileReader();
        const imagePromise = new Promise((resolve) => {
          reader.onload = (e) => resolve(e.target.result);
        });
        reader.readAsDataURL(file);
        newImagesArray.push(await imagePromise);
      } catch (err) {
        console.error("Error processing image:", err);
      }
    }

    setNewImages([...newImages, ...newImagesArray]);
  };

  const removeExistingImage = (index) =>
    setImages(images.filter((_, i) => i !== index));

  const removeNewImage = (index) =>
    setNewImages(newImages.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return setError("يرجى إدخال نص التقييم");
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `/api/reviews/${review._id}`,
        { rating, text, images: [...images, ...newImages] },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        onReviewUpdated(response.data.review);
      }
    } catch (err) {
      console.error("Error updating review:", err);
      setError(
        err.response?.data?.message ||
          "حدث خطأ أثناء تحديث التقييم. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-pink-200"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">تعديل تقييمك</h3>
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer text-gray-500 hover:text-gray-700"
        >
          <IoMdClose size={24} />
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          التقييم
        </label>
        <StarRating rating={rating} setRating={setRating} editable={true} />
      </div>

      <div className="mb-4">
        <label
          htmlFor="reviewText"
          className="block text-gray-700 font-semibold mb-2"
        >
          تعليقك
        </label>
        <textarea
          id="reviewText"
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          placeholder="اكتب تعليقك هنا..."
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          الصور الحالية
        </label>
        {images.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-3">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="w-20 h-20 rounded-md overflow-hidden border border-gray-200">
                  <img
                    src={image}
                    alt={`صورة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeExistingImage(index)}
                  className="cursor-pointer absolute -top-2 -left-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <IoMdClose size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">لا توجد صور حالية</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          إضافة صور جديدة (اختياري)
        </label>
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 h-32 flex flex-col justify-center items-center cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          <FaCamera className="mx-auto text-gray-400 text-2xl mb-2" />
          <p className="text-gray-500">انقر لإضافة صور جديدة</p>
        </div>

        {newImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {newImages.map((image, index) => (
              <div key={index} className="relative group">
                <div className="w-20 h-20 rounded-md overflow-hidden border border-gray-200">
                  <img
                    src={image}
                    alt={`صورة جديدة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeNewImage(index)}
                  className="cursor-pointer absolute -top-2 -left-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <IoMdClose size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="flex space-x-4">
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200 disabled:bg-pink-300 ml-2"
        >
          {loading ? "جاري التحديث..." : "تحديث التقييم"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
};

const ReviewSection = ({ serviceId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/reviews/service/${serviceId}`);
        setReviews(response.data.reviews);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching reviews:", err);
        setError("حدث خطأ أثناء جلب التقييمات");
        setLoading(false);
      }
    };
    if (serviceId) fetchReviews();
  }, [serviceId]);

  const handleReviewAdded = (newReview) => {
    setReviews([newReview, ...reviews]);
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
  };

  const handleReviewUpdated = (updatedReview) => {
    setReviews(
      reviews.map((review) =>
        review._id === updatedReview._id ? updatedReview : review
      )
    );
    setEditingReview(null);
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(`/api/reviews/${reviewId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setReviews(reviews.filter((review) => review._id !== reviewId));
        setDeleteConfirm(null);
      }
    } catch (err) {
      console.error("Error deleting review:", err);
      setError(
        err.response?.data?.message ||
          "حدث خطأ أثناء حذف التقييم. يرجى المحاولة مرة أخرى."
      );
    }
  };

  return (
    <div className="mt-12 mb-20">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        التقييمات والمراجعات
      </h2>

      {!editingReview && (
        <ReviewForm serviceId={serviceId} onReviewAdded={handleReviewAdded} />
      )}

      {editingReview && (
        <EditReviewForm
          review={editingReview}
          onCancel={handleCancelEdit}
          onReviewUpdated={handleReviewUpdated}
        />
      )}

      {/* تأكيد الحذف */}
      {deleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            onClick={() => setDeleteConfirm(null)}
            className="absolute inset-0 bg-black/30 "
          ></div>
          <div className="relative bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              تأكيد الحذف
            </h3>
            <p className="text-gray-600 mb-6">
              هل أنت متأكد من رغبتك في حذف هذا التقييم؟ لا يمكن التراجع عن هذا
              الإجراء.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200 ml-2"
              >
                إلغاء
              </button>
              <button
                onClick={() => handleDeleteReview(deleteConfirm)}
                className="cursor-pointer bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-200"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-pink-500"></div>
          <p className="mt-2 text-gray-500">جاري تحميل التقييمات...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-700">{error}</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <p className="text-gray-500">
            لا توجد تقييمات لهذه الخدمة حتى الآن. كن أول من يقيم!
          </p>
        </div>
      ) : (
        <div>
          <div className="mb-4 flex items-center">
            <p className="text-gray-700">
              <span className="font-bold">{reviews.length}</span> تقييم
            </p>
          </div>

          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              onEdit={handleEditReview}
              onDelete={(reviewId) => setDeleteConfirm(reviewId)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
