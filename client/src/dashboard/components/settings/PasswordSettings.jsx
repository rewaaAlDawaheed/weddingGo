import React, { useState } from "react";
import axios from "axios";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";

const PasswordSettings = () => {
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);   // ONE toggle for new + confirm

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("كلمات المرور الجديدة غير متطابقة");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setPasswordError("يجب أن تكون كلمة المرور 6 أحرف على الأقل");
      return;
    }

    setPasswordLoading(true);

    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };

      const body = JSON.stringify({
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
      });

      const res = await axios.put("/api/auth/change-password", body, config);

      if (res.data.success) {
        setPasswordSuccess("تم تغيير كلمة المرور بنجاح!");
        setPasswordData({
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (err) {
      setPasswordError(err.response?.data?.message || "فشل في تغيير كلمة المرور");
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6 text-right">
        تغيير كلمة المرور
      </h2>

      {passwordError && (
        <div className="text-red-500 text-sm mb-4 text-right">{passwordError}</div>
      )}
      {passwordSuccess && (
        <div className="text-green-500 text-sm mb-4 text-right">{passwordSuccess}</div>
      )}

      <form onSubmit={handlePasswordUpdate} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 text-right mb-2">
            كلمة المرور الحالية
          </label>
          <div className="relative">
            {showOld ? (
            <FiEyeOff
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowOld(false)}
            />
          ) : (
            <FiEye
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowOld(true)}
            />
          )}
            <FiLock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showOld ? "text" : "password"}
              name="oldPassword"
              value={passwordData.oldPassword}
              onChange={handlePasswordChange}
              className="w-full pr-8 pl-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
              placeholder="أدخل كلمة المرور الحالية"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 text-right mb-2">
            كلمة المرور الجديدة
          </label>
          <div className="relative">
          {showNew ? (
            <FiEyeOff
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowNew(false)}
            />
          ) : (
            <FiEye
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowNew(true)}
            />
          )}
            <FiLock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showNew ? "text" : "password"}
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className="w-full pr-8 pl-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
              placeholder="أدخل كلمة المرور الجديدة"
              required
            />

          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 text-right mb-2">
            تأكيد كلمة المرور الجديدة
          </label>
          <div className="relative">
          {showNew ? (
            <FiEyeOff
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowNew(false)}
            />
          ) : (
            <FiEye
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => setShowNew(true)}
            />
          )}
            <FiLock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showNew ? "text" : "password"}
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              className="w-full pr-8 pl-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
              placeholder="أعد إدخال كلمة المرور الجديدة"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={passwordLoading}
          className="cursor-pointer w-full bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <FiLock className="w-4 h-4" />
          {passwordLoading ? "جاري التغيير..." : "تغيير كلمة المرور"}
        </button>
      </form>
    </div>
  );
};

export default PasswordSettings;