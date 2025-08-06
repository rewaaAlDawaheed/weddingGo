import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiPhone, FiLock, FiEye, FiUser, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";
import Select from "react-select";

const SignUpForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userType, setUserType] = useState({ value: "user", label: "مستخدم" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { name, phone, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUserTypeChange = (selectedOption) => {
    setUserType(selectedOption);
  };

  const userTypeOptions = [
    { value: "user", label: "مستخدم" },
    { value: "provider", label: "مقدم خدمة" },
  ];

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: "rgb(249 250 251)",
      borderColor: "rgb(209 213 219)",
      padding: "4px",
      "&:hover": {
        borderColor: "rgb(209 213 219)",
      },
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? "#f9a8d4" : "white",
      color: state.isSelected ? "white" : "black",
      textAlign: "right",
      "&:hover": {
        backgroundColor: state.isSelected ? "#f9a8d4" : "#fce7f3",
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      textAlign: "right",
    }),
    singleValue: (provided) => ({
      ...provided,
      textAlign: "right",
    }),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!userType) return setError("Please select a user type.");

    if (password !== confirmPassword)
      return setError("Passwords do not match.");

    if (password.length < 6)
      return setError("Password must be at least 6 characters long.");

    try {
      setLoading(true);
      const config = { headers: { "Content-Type": "application/json" } };
      const body = JSON.stringify({
        name,
        phone,
        password,
        userType: userType.value,
      });

      const res = await axios.post("/api/auth/signup", body, config);

      if (res.data.success) {
        setSuccess(res.data.message + " Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 500);
      } else {
        setError(res.data.message || "An unknown error occurred.");
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Server error. Please try again later.");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const backgroundImageUrl =
    "https://res.cloudinary.com/dcbnfague/image/upload/v1746938512/f80187320c1ea1de3ddcd106aaf8f25aba4d00d4_gfplbj.webp";

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Left Panel */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-sm space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            إنشاء حساب
          </h2>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {success && (
            <p className="text-green-500 text-sm text-center">{success}</p>
          )}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 text-right mb-1">
                نوع المستخدم
              </label>
              <Select
                options={userTypeOptions}
                value={userType}
                onChange={handleUserTypeChange}
                placeholder="اختر نوع المستخدم"
                styles={customStyles}
                className="text-right"
                isRtl={true}
              />
            </div>

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 text-right mb-1"
              >
                الاسم
              </label>
              <div className="mt-1 relative rounded-md shadow-sm border border-gray-300 bg-gray-50 flex items-center px-3 py-2.5">
                <FiUser className="text-gray-400 me-2 text-lg" />
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={handleChange}
                  id="name"
                  className="block w-full text-right border-0 focus:ring-0 focus:border-0 bg-transparent placeholder-gray-400 sm:text-sm"
                  placeholder="أدخل اسمك"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 text-right mb-1"
              >
                رقم الجوال
              </label>
              <div className="mt-1 relative rounded-md shadow-sm border border-gray-300 bg-gray-50 flex items-center px-3 py-2.5">
                <FiPhone className="text-gray-400 me-2 text-lg" />
                <input
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={handleChange}
                  id="phone"
                  className="block w-full text-right border-0 focus:ring-0 focus:border-0 bg-transparent placeholder-gray-400 sm:text-sm"
                  placeholder="0590000000"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 text-right mb-1"
              >
                كلمة المرور
              </label>
              <div className="mt-1 relative rounded-md shadow-sm border border-gray-300 bg-gray-50 flex items-center px-3 py-2.5">
                <FiLock className="text-gray-400 me-2 text-lg" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={handleChange}
                  id="password"
                  className="block w-full border-0 focus:ring-0 focus:border-0 bg-transparent placeholder-gray-400 sm:text-sm"
                  placeholder="************"
                />
              {showPassword ? (
                <FiEyeOff
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <FiEye
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 text-right mb-1"
              >
                تأكيد كلمة المرور
              </label>
              <div className="mt-1 relative rounded-md shadow-sm border border-gray-300 bg-gray-50 flex items-center px-3 py-2.5">
                <FiLock className="text-gray-400 me-2 text-lg" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={handleChange}
                  id="confirmPassword"
                  className="block w-full border-0 focus:ring-0 focus:border-0 bg-transparent placeholder-gray-400 sm:text-sm"
                  placeholder="************"
                />
              {showPassword ? (
                <FiEyeOff
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <FiEye
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-custom-pink-text bg-custom-pink hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transition-colors disabled:opacity-50"
            >
              {loading ? "جاري الإنشاء..." : "إنشاء حساب"}
            </button>
          </form>

          <div className="text-center text-sm text-gray-600">
            لديك حساب بالفعل؟{" "}
            <Link
              to="/login"
              className="font-medium text-custom-pink hover:text-pink-400 hover:underline"
            >
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div
        className="w-full md:w-1/2 bg-cover bg-center flex flex-col justify-center items-center p-8 md:p-12 text-white relative"
        style={{ backgroundImage: `url(${backgroundImageUrl})` }}
      >
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold">
            ✨ "انضم إلى عالم الأحلام!"
          </h1>
          <p className="text-lg lg:text-xl leading-relaxed max-w-md mx-auto">
            سجل حسابك الآن وابدأ رحلة تخطيط حفل زفافك المثالي.
            <br />
            🎉 خطوة واحدة تفصلك عن تحقيق أحلامك.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
