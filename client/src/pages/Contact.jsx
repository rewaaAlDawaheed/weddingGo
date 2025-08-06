import React, { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiUser,
  FiMessageSquare,
  FiTag,
} from "react-icons/fi";
import HeroSection from "../components/HeroSection";
import axios from "axios";

const MapPlaceholder = () => (
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13607.270819200432!2d34.47712276775818!3d31.501694189274943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14fd7f054e542767%3A0x7ff98dc913046392!2z2LrYstip!5e0!3m2!1sar!2seg!4v1748233127074!5m2!1sar!2seg"
    width="100%"
    height="450"
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
);

const InputField = ({
  id,
  name,
  type,
  placeholder,
  icon,
  value,
  onChange,
  required = false,
  isTextarea = false,
}) => (
  <div className="mb-5">
    <label htmlFor={id} className="sr-only">
      {placeholder}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 right-0 pr-4 flex pt-[13px] pointer-events-none">
        {React.cloneElement(icon, { className: "text-gray-400", size: 20 })}
      </div>
      {isTextarea ? (
        <textarea
          id={id}
          name={name}
          rows="5"
          placeholder={placeholder + (required ? " *" : "")}
          value={value}
          onChange={onChange}
          required={required}
          className="block w-full bg-gray-50 border border-gray-300 rounded-lg py-3 pr-12 pl-4 focus:ring-pink-500 focus:border-pink-500 transition duration-150 ease-in-out sm:text-sm placeholder-gray-500"
        />
      ) : (
        <input
          type={type}
          id={id}
          name={name}
          placeholder={placeholder + (required ? " *" : "")}
          value={value}
          onChange={onChange}
          required={required}
          className="block w-full text-right bg-gray-50 border border-gray-300 rounded-lg py-3 pr-12 pl-4 focus:ring-pink-500 focus:border-pink-500 transition duration-150 ease-in-out sm:text-sm placeholder-gray-500"
        />
      )}
    </div>
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const config = { headers: { "Content-Type": "application/json" } };
      const res = await axios.post("/api/contact", formData, config);

      if (res.data.success) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        }); // Reset form
      } else {
        // Handle error
        alert("حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.");
      }
    } catch (error) {
      alert(error || "حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-rose-50 min-h-screen flex flex-col py-20">
      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection
          backgroundImage="https://plus.unsplash.com/premium_photo-1677005250926-488201da904a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          title=" تواصل معنا"
          description="نحن هنا للإجابة على جميع استفساراتكم ومساعدتكم في التخطيط ليومكم المثالي. لا تترددوا في التواصل!"
        />

        {/* Contact Form and Details Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-xl">
              <h2 className="text-2xl md:text-3xl text-center font-bold text-gray-800 mb-10">
                أرسل لنا رسالة
              </h2>
              {isSubmitted ? (
                <div
                  className="bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-md shadow-md"
                  role="alert"
                >
                  <p className="font-bold text-lg mb-2">شكراً لتواصلك!</p>
                  <p>
                    لقد تم استلام رسالتك بنجاح. سنتواصل معك في أقرب وقت ممكن.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <InputField
                      id="name"
                      name="name"
                      type="text"
                      placeholder="الاسم الكامل"
                      icon={<FiUser />}
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      id="email"
                      name="email"
                      type="email"
                      placeholder="البريد الإلكتروني"
                      icon={<FiMail />}
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <InputField
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="رقم الهاتف"
                    required
                    icon={<FiPhone />}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <InputField
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="الموضوع"
                    icon={<FiTag />}
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    id="message"
                    name="message"
                    placeholder="رسالتك..."
                    icon={<FiMessageSquare />}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    isTextarea
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="cursor-pointer w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <FiSend size={20} className="ml-2" /> إرسال الرسالة
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
            <div className="mt-16">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                موقعنا على الخريطة
              </h2>
              <MapPlaceholder />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;
