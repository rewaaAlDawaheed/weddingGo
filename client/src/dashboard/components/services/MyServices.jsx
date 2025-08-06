import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import { Link } from "react-router-dom";
import Spinner from "../../../components/Spinner";
import { toast } from "react-toastify";
import { BiX } from "react-icons/bi";

const serviceTypes = [
  { label: "حجز القاعات", value: "hallBooking" },
  { label: "التصوير والفيديو", value: "photographyVideo" },
  { label: "الزفة والموسيقى", value: "musicProcession" },
  { label: "الديكور والكوشة", value: "decoration" },
  { label: "تنظيم الحفل", value: "eventOrganization" },
  { label: "توزيعات الزفاف", value: "weddingFavors" },
];

const ServiceCard = ({ service, onDelete, onEdit }) => {
  const {
    _id,
    title,
    description,
    price,
    images,
    type,
    averageRating,
    numReviews,
  } = service;

  const serviceTypeLabel =
    serviceTypes.find((item) => item.value === type)?.label || "";

  const formattedPrice = price ? `${price} $` : "";

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={images && images.length > 0 ? images[0] : "/default-service.jpg"}
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2 bg-rose-500 text-white px-2 py-1 rounded-md text-sm">
          {serviceTypeLabel}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 mb-3 line-clamp-2">{description}</p>

        <div className="flex justify-between items-center mb-3">
          <span className="text-xl font-bold text-rose-600">
            {formattedPrice}
          </span>
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="text-gray-700">
              {averageRating ? averageRating.toFixed(1) : "0"}
            </span>
            <span className="text-gray-500 text-sm mr-1">({numReviews})</span>
          </div>
        </div>

        <div className="flex justify-between pt-3 border-t border-gray-200">
          <Link
            to={`/service/${_id}`}
            className="text-blue-600 hover:text-blue-800 flex items-center"
            target="_blank"
          >
            <FiEye className="mr-1" /> عرض
          </Link>
          <button
            onClick={() => onEdit(service)}
            className="cursor-pointer text-green-600 hover:text-green-800 flex items-center"
          >
            <FiEdit className="mr-1" /> تعديل
          </button>
          <button
            onClick={() => onDelete(_id, title)}
            className="cursor-pointer text-red-600 hover:text-red-800 flex items-center"
          >
            <FiTrash2 className="mr-1" /> حذف
          </button>
        </div>
      </div>
    </div>
  );
};

const EditServiceForm = ({ service, onCancel, onUpdate }) => {
  const [formData, setFormData] = useState({
    title: service.title || "",
    description: service.description || "",
    type: service.type || "",
    location: service.location || "",
    price: service.price || "",
    images: service.images || [],
  });

  const [newImages, setNewImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImages((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeExistingImage = (index) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index),
    });
  };

  const removeNewImage = (index) => {
    setNewImages(newImages.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      };

      const allImages = [...formData.images, ...newImages];

      const updatedService = {
        ...formData,
        images: allImages,
      };

      const res = await axios.put(
        `/api/services/${service._id}`,
        updatedService,
        config
      );

      toast.success("تم تحديث الخدمة بنجاح");
      onUpdate(res.data.service);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "فشل في تحديث الخدمة");
      toast.error(err.response?.data?.message || "فشل في تحديث الخدمة");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">تعديل الخدمة</h2>

      {error && <div className="text-red-500 mb-4">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">عنوان الخدمة</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">وصف الخدمة</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 min-h-[100px]"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">نوع الخدمة</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
            required
          >
            <option value="">اختر نوع الخدمة</option>
            {serviceTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {formData.type === "hallBooking" && (
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">الموقع</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">السعر</label>
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">الصور الحالية</label>
          <div className="flex flex-wrap gap-2">
            {formData.images.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image}
                  alt={`صورة ${index + 1}`}
                  className="w-24 h-24 object-cover rounded-md"
                />
                <button
                  type="button"
                  onClick={() => removeExistingImage(index)}
                  className="cursor-pointer absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                >
                  <BiX></BiX>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">إضافة صور جديدة</label>
          <input
            type="file"
            onChange={handleImageChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
            multiple
            accept="image/*"
          />

          {newImages.length > 0 && (
            <div className="mt-2">
              <p className="text-gray-700 mb-2">الصور الجديدة</p>
              <div className="flex flex-wrap gap-2">
                {newImages.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`صورة جديدة ${index + 1}`}
                      className="w-24 h-24 object-cover rounded-md"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="cursor-pointer absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      <BiX></BiX>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="cursor-pointer px-4 py-2 bg-rose-500 text-white rounded-md hover:bg-rose-600 disabled:bg-rose-300"
            disabled={loading}
          >
            {loading ? "جاري التحديث..." : "تحديث الخدمة"}
          </button>
        </div>
      </form>
    </div>
  );
};

const MyServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingService, setEditingService] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState({ id: "", title: "" });

  const fetchServices = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.get("/api/services/provider", config);
      setServices(res.data.services);
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "فشل في تحميل الخدمات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = (id, title) => {
    setServiceToDelete({ id, title });
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      await axios.delete(`/api/services/${serviceToDelete.id}`, config);

      setServices(
        services.filter((service) => service._id !== serviceToDelete.id)
      );
      toast.success("تم حذف الخدمة بنجاح");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "فشل في حذف الخدمة");
    } finally {
      setShowDeleteConfirm(false);
      setServiceToDelete({ id: "", title: "" });
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdate = (updatedService) => {
    setServices(
      services.map((service) =>
        service._id === updatedService._id ? updatedService : service
      )
    );
    setEditingService(null);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">إدارة خدماتي</h1>

      {editingService && (
        <EditServiceForm
          service={editingService}
          onCancel={() => setEditingService(null)}
          onUpdate={handleUpdate}
        />
      )}

      {error && <div className="text-red-500 mb-4">{error}</div>}

      {loading ? (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      ) : services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-gray-600 mb-4">لا توجد خدمات مضافة حالياً.</p>
          <Link
            to="/dashboard"
            className="inline-block px-4 py-2 bg-rose-500 text-white rounded-md hover:bg-rose-600"
          >
            إضافة خدمة جديدة
          </Link>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            onClick={() => setShowDeleteConfirm(false)}
            className="absolute inset-0 bg-black/40"
          ></div>
          <div className="relative bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">تأكيد الحذف</h3>
            <p className="mb-6">
              هل أنت متأكد من حذف الخدمة:{" "}
              <span className="font-bold">{serviceToDelete.title}</span>؟
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="cursor-pointer px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDelete}
                className="cursor-pointer px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                تأكيد الحذف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyServices;
