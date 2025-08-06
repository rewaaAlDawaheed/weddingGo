import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../../../components/Spinner";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const StarRating = ({ rating }) => {
  return (
    <div className="flex mt-1.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const ReviewCard = ({ review, onDelete, onEdit }) => {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("ar-EG", options);
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-md mb-4 relative">
      <div className="absolute top-4 left-4 flex space-x-2">
        <button
          onClick={() => onEdit(review)}
          className="cursor-pointer text-blue-500 hover:text-blue-700 transition-colors"
        >
          <FiEdit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(review._id)}
          className="cursor-pointer text-red-500 hover:text-red-700 transition-colors"
        >
          <FiTrash2 size={18} />
        </button>
      </div>

      <div className="flex gap-4 mb-3">
        <div>
          <h3 className="font-bold text-lg">{review.service.title}</h3>
          <p className="text-sm text-gray-500">
            {formatDate(review.createdAt)}
          </p>
        </div>
        <StarRating rating={review.rating} />
      </div>

      <div className="mb-4">
        <p className="text-gray-700">{review.text}</p>
      </div>

      {review.images && review.images.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {review.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`صورة المراجعة ${index + 1}`}
              className="w-20 h-20 object-cover rounded"
            />
          ))}
        </div>
      )}
    </div>
  );
};

const EditReviewForm = ({ review, onCancel, onSave }) => {
  const [formData, setFormData] = useState({
    rating: review.rating,
    text: review.text,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      await axios.put(`/api/reviews/${review._id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      onSave();
    } catch (err) {
      console.error("Error updating review:", err);
      setError("حدث خطأ أثناء تحديث المراجعة. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-md mb-4">
      <h3 className="font-bold text-lg mb-4">تعديل المراجعة</h3>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">التقييم</label>
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          >
            <option value="5">5 نجوم - ممتاز</option>
            <option value="4">4 نجوم - جيد جداً</option>
            <option value="3">3 نجوم - جيد</option>
            <option value="2">2 نجوم - مقبول</option>
            <option value="1">1 نجمة - سيء</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">المراجعة</label>
          <textarea
            name="text"
            value={formData.text}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-500"
            rows="4"
            required
          ></textarea>
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
            disabled={loading}
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="cursor-pointer px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
            disabled={loading}
          >
            {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
          </button>
        </div>
      </form>
    </div>
  );
};

function UserReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchUserReviews = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        setError("يرجى تسجيل الدخول أولاً");
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.get("/api/reviews/user", config);
      setReviews(res.data.reviews);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching reviews:", err);
      setError("فشل في جلب المراجعات. يرجى المحاولة مرة أخرى.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserReviews();
  }, []);

  const handleEdit = (review) => {
    setEditingReview(review);
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
  };

  const handleSaveEdit = () => {
    setEditingReview(null);
    fetchUserReviews();
  };

  const handleDelete = async (reviewId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/reviews/${reviewId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReviews(reviews.filter((review) => review._id !== reviewId));
      setDeleteConfirm(null);
    } catch (err) {
      console.error("Error deleting review:", err);
      setError("فشل في حذف المراجعة. يرجى المحاولة مرة أخرى.");
    }
  };

  if (loading) return <Spinner />;

  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold mb-6">مراجعاتي</h1>

      {deleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            onClick={() => setDeleteConfirm(null)}
            className="absolute inset-0 bg-black/40"
          ></div>
          <div className="relative bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">تأكيد الحذف</h3>
            <p className="mb-6">هل أنت متأكد من رغبتك في حذف هذه المراجعة؟</p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                إلغاء
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="cursor-pointer px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-600">لم تقم بإضافة أي مراجعات بعد.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {editingReview && (
            <EditReviewForm
              review={editingReview}
              onCancel={handleCancelEdit}
              onSave={handleSaveEdit}
            />
          )}

          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              onEdit={handleEdit}
              onDelete={(id) => setDeleteConfirm(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserReviews;
