import React, { useState, useRef } from "react";
import { LuPackage } from "react-icons/lu";
import { BsTextParagraph } from "react-icons/bs";
import { BiImages } from "react-icons/bi";
import { FiDollarSign } from "react-icons/fi";
import { MdCategory, MdLocationOn } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import Select from "react-select";
import axios from "axios";

const InputField = ({
  label,
  id,
  type = "text",
  icon,
  placeholder,
  isTextarea = false,
  isSelect = false,
  options = [],
  ...rest
}) => (
  <div className="mb-6">
    <label
      htmlFor={id}
      className="block text-md font-semibold text-gray-700 mb-2"
    >
      {label}
    </label>
    <div className="relative rounded-md shadow-sm">
      {icon && (
        <div
          className={`absolute inset-y-0 ${
            isTextarea ? "top-3" : ""
          } right-0 pr-4 flex items-center ${
            isTextarea ? "items-start" : "items-center"
          } pointer-events-none`}
        >
          {React.cloneElement(icon, { className: "text-gray-400", size: 22 })}
        </div>
      )}
      {isTextarea ? (
        <textarea
          id={id}
          name={id}
          rows={4}
          placeholder={placeholder}
          className="block w-full bg-gray-50 border border-gray-300 rounded-lg py-3 pr-12 pl-4 focus:ring-pink-500 focus:border-pink-500 transition duration-150 ease-in-out sm:text-sm placeholder-gray-400"
          {...rest}
        />
      ) : isSelect ? (
        <Select
          id={id}
          name={id}
          options={options.map((option) => ({
            value: option.value,
            label: option.label,
          }))}
          placeholder={placeholder}
          className="react-select-container"
          classNamePrefix="react-select"
          styles={{
            control: (provided, state) => ({
              ...provided,
              backgroundColor: "#f9fafb",
              border: state.isFocused
                ? "1px solid #ec4899"
                : "1px solid #d1d5db",
              borderRadius: "0.5rem",
              padding: "0.5rem 0.75rem 0.5rem 0.5rem",
              boxShadow: state.isFocused ? "0 0 0 1px #ec4899" : "none",
              "&:hover": {
                borderColor: "#ec4899",
              },
              fontSize: "0.875rem",
              color: "#374151",
              minHeight: "48px",
            }),
            placeholder: (provided) => ({
              ...provided,
              color: "#9ca3af",
            }),
            singleValue: (provided) => ({
              ...provided,
              color: "#374151",
            }),
            menu: (provided) => ({
              ...provided,
              borderRadius: "0.5rem",
              border: "1px solid #d1d5db",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }),
            option: (provided, state) => ({
              ...provided,
              backgroundColor: state.isSelected
                ? "#ec4899"
                : state.isFocused
                ? "#fce7f3"
                : "white",
              color: state.isSelected ? "white" : "#374151",
              "&:hover": {
                backgroundColor: state.isSelected ? "#ec4899" : "#fce7f3",
              },
            }),
          }}
          {...rest}
        />
      ) : (
        <input
          type={type}
          id={id}
          name={id}
          placeholder={placeholder}
          className="block w-full bg-gray-50 border border-gray-300 rounded-lg py-3 pr-12 pl-4 focus:ring-pink-500 focus:border-pink-500 transition duration-150 ease-in-out sm:text-sm placeholder-gray-400"
          {...rest}
        />
      )}
    </div>
  </div>
);

const resizeImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = () => {
      const img = new Image();
      img.src = reader.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions if width > 1000px
        if (width > 1000) {
          height = Math.round((height * 1000) / width);
          width = 1000;
        }

        canvas.width = width;
        canvas.height = height;

        // Draw and resize image on canvas
        ctx?.drawImage(img, 0, 0, width, height);

        // Convert to WebP format with base64
        const preview = canvas.toDataURL("image/webp", 0.9);

        resolve({ preview, name: file.name, type: "image/webp" });
      };

      img.onerror = (error) => reject(error);
    };

    reader.onerror = (error) => reject(error);
  });
};

const CreateServiceForm = () => {
  const [selectedServiceType, setSelectedServiceType] = useState();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
  });
  const [images, setImages] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const serviceTypes = [
    { label: "حجز القاعات", value: "hallBooking" },
    { label: "التصوير والفيديو", value: "photographyVideo" },
    { label: "الزفة والموسيقى", value: "musicProcession" },
    { label: "الديكور والكوشة", value: "decoration" },
    { label: "تنظيم الحفل", value: "eventOrganization" },
    { label: "توزيعات الزفاف", value: "weddingFavors" },
  ];

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b pb-4">
        إضافة خدمة جديدة
      </h2>
      {error && (
        <div className="text-red-500 text-sm mb-4 text-right">{error}</div>
      )}
      {success && (
        <div className="text-green-500 text-sm mb-4 text-right">{success}</div>
      )}

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setError("");
          setSuccess("");
          setLoading(true);

          try {
            if (!selectedServiceType) throw new Error("يرجى اختيار نوع الخدمة");

            if (images.length === 0) throw new Error("يرجى إضافة صور للخدمة");

            const payload = {
              title: formData.title,
              description: formData.description,
              type: selectedServiceType.value,
              price: formData.price,
              images: images.map((file) => file.preview),
            };

            if (selectedServiceType.value === "hallBooking") {
              if (!formData.location) throw new Error("يرجى إدخال موقع القاعة");
              payload.location = formData.location;
            }

            const token = localStorage.getItem("token");
            const config = {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            };

            const res = await axios.post("/api/services", payload, config);

            if (res.data.success) {
              setSuccess("تم إضافة الخدمة بنجاح");
              // Reset form
              setFormData({
                title: "",
                description: "",
                location: "",
                price: "",
              });
              setSelectedServiceType(null);
              setImages([]);
            }
          } catch (err) {
            setError(
              err.response?.data?.message ||
                err.message ||
                "فشل في إضافة الخدمة"
            );
          } finally {
            setLoading(false);
          }
        }}
      >
        <InputField
          label="نوع الخدمة"
          id="serviceType"
          icon={<MdCategory />}
          placeholder="اختر نوع الخدمة"
          isSelect
          options={serviceTypes}
          onChange={(value) => setSelectedServiceType(value)}
          value={selectedServiceType}
        />
        <InputField
          label="اسم الخدمة"
          id="serviceName"
          icon={<LuPackage />}
          placeholder="مثال: تصوير فوتوغرافي لحفل الزفاف"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        {selectedServiceType?.value === "hallBooking" && (
          <InputField
            label="الموقع"
            id="serviceLocation"
            icon={<MdLocationOn />}
            placeholder="أدخل موقع القاعة"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
          />
        )}
        <InputField
          label="وصف الخدمة"
          id="serviceDescription"
          icon={<BsTextParagraph />}
          isTextarea
          placeholder="أدخل وصفاً تفصيلياً للخدمة المقدمة..."
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <InputField
          label="سعر الخدمة"
          id="servicePrice"
          type="text"
          icon={<FiDollarSign />}
          placeholder="مثال: 150$"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />
        <div className="mb-6">
          <label className="block text-md font-semibold text-gray-700 mb-2">
            إضافة الوسائط
          </label>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors bg-gray-50 ${
              isDragging ? "border-pink-500 bg-pink-50" : "border-gray-300"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
            onDrop={async (e) => {
              e.preventDefault();
              setIsDragging(false);
              const files = Array.from(e.dataTransfer.files).filter((file) =>
                file.type.startsWith("image/")
              );
              if (files.length === 0) return;

              const processedFiles = await Promise.all(
                files.map((file) => resizeImage(file))
              );
              setImages((prev) => [...prev, ...processedFiles]);
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              multiple
              accept="image/*"
              onChange={async (e) => {
                const files = Array.from(e.target.files || []);
                if (files.length === 0) return;

                const processedFiles = await Promise.all(
                  files.map((file) => resizeImage(file))
                );
                setImages((prev) => [...prev, ...processedFiles]);
              }}
            />
            <div className="flex items-center justify-center gap-2 min-h-[8rem]">
              <BiImages className="text-gray-400" size={31} />
              <p className="text-gray-500">
                {isDragging
                  ? "أفلت الصور هنا"
                  : "اسحب وأفلت الصور هنا أو انقر للاختيار"}
              </p>
            </div>
          </div>

          {images.length > 0 && (
            <div className="mt-4">
              <div className="flex flex-wrap gap-4">
                {images.map((file, idx) => (
                  <div key={idx} className="relative group">
                    <div className="relative w-[7.4rem] h-[7.4rem] border rounded-lg overflow-hidden">
                      <img
                        src={file.preview}
                        alt={`Preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {idx === 0 && (
                        <div className="absolute bottom-0 left-0 right-0 bg-pink-500/80 text-white text-xs py-1 text-center">
                          الصورة الرئيسية
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImages((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      className="cursor-pointer absolute -top-2 -left-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <IoMdClose size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 text-lg"
        >
          {loading ? "جاري الإضافة..." : "إضافة الخدمة"}
        </button>
      </form>
    </div>
  );
};

export default CreateServiceForm;
