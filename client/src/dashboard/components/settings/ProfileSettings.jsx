import React, { useState } from "react";
import axios from "axios";
import { FiUser, FiCamera, FiSave } from "react-icons/fi";

const ProfileSettings = ({ user, onUserUpdate }) => {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    profilePic: user?.profilePic || "",
  });
  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profilePic: reader.result }); // For preview
        setProfilePic(reader.result); // Store base64 string for submission
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const payload = {
        name: formData.name,
      };

      if (profilePic) payload.profilePic = profilePic;

      const config = {
        headers: {
          "Content-Type": "application/json", // Change content type
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.put("/api/auth/update-profile", payload, config);

      if (res.data.success) {
        setSuccess("تم تحديث الملف الشخصي بنجاح!");
        // Update localStorage
        const updatedUser = { ...user, ...res.data.user };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        onUserUpdate(updatedUser);
      }
    } catch (err) {
      setError(err.response?.data?.message || "فشل في تحديث الملف الشخصي");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6 text-right">
        معلومات الملف الشخصي
      </h2>

      {error && (
        <div className="text-red-500 text-sm mb-4 text-right">{error}</div>
      )}
      {success && (
        <div className="text-green-500 text-sm mb-4 text-right">{success}</div>
      )}

      <form onSubmit={handleProfileUpdate} className="space-y-6">
        {/* Profile Picture */}
        <div className="flex flex-col items-center">
          <label className="relative cursor-pointer">
            <img
              src={formData.profilePic || "/default-avatar.svg"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
            />
            <div className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
              <FiCamera className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </label>
          <p className="text-sm text-gray-500 mt-2 text-center">
            انقر على الكاميرا لتغيير الصورة
          </p>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 text-right mb-2">
            الاسم
          </label>
          <div className="relative">
            <FiUser className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full pr-8 pl-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
              placeholder="أدخل اسمك"
              required
            />
          </div>
        </div>

        {/* Read-only fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700 text-right mb-2">
            رقم الجوال (لا يمكن تغييره)
          </label>
          <input
            type="text"
            value={user?.phone || ""}
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100 text-right"
            disabled
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 text-right mb-2">
            نوع المستخدم (لا يمكن تغييره)
          </label>
          <input
            type="text"
            value={user?.userType === "user" ? "مستخدم" : "مقدم خدمة"}
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100 text-right"
            disabled
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <FiSave className="w-4 h-4" />
          {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
        </button>
      </form>
    </div>
  );
};

export default ProfileSettings;
