import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiPhone, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { phone, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 6)
      return setError("Password must be at least 6 characters long.");

    try {
      const body = JSON.stringify({ phone, password });
      const res = await axios.post("/api/auth/login", body, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.success) {
        setSuccess(res.data.message + " جاري تحويلك...");
        // Redirect to dashboard or home page after a short delay
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);
        setTimeout(() => {
          navigate("/");
          window.location.reload();
        }, 500);
      } else setError(res.data.message || "Login failed. Please try again.");
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message)
        setError(err.response.data.message);
      else setError("Server error. Please try again later.");
      console.error("Login error:", err);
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
            تسجيل الدخول
          </h2>

          {error && (
            <p className="text-red-500 text-sm text-center py-2">{error}</p>
          )}
          {success && (
            <p className="text-green-500 text-sm text-center py-2">{success}</p>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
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
                  id="phone"
                  value={phone}
                  onChange={handleChange}
                  className="block w-full text-right border-0 focus:ring-0 focus:border-0 bg-transparent placeholder-gray-400 sm:text-sm"
                  placeholder="0590000000"
                  required
                />
              </div>
            </div>

            <div className="mb-8">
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
                  id="password"
                  value={password}
                  onChange={handleChange}
                  className="block w-full border-0 focus:ring-0 focus:border-0 bg-transparent placeholder-gray-400 sm:text-sm"
                  placeholder="************"
                  required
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
              className="cursor-pointer w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-custom-pink-text bg-custom-pink hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transition-colors"
            >
              تسجيل الدخول
            </button>
          </form>

          <div className="text-center text-sm text-gray-600">
            ليس لدي حساب؟{" "}
            <Link
              to="/signup"
              className="font-medium text-custom-pink hover:text-pink-400 hover:underline"
            >
              إنشاء حساب
            </Link>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div
        className="w-full md:w-1/2 bg-cover bg-center flex flex-col justify-center items-center p-8 md:p-12 text-white relative"
        style={{ backgroundImage: `url(${backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold">
            ✨ "مرحبًا بك في عالم الأحلام!"
          </h1>
          <p className="text-lg lg:text-xl leading-relaxed max-w-md mx-auto">
            ابدأ رحلتك معنا لتنظيم حفلك المثالي بكل سلاسة وأناقة.
            <br />
            🎉 سجّل الدخول وابدأ بتصميم لحظات لا تُنسى.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
