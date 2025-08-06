import React from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaYoutube,
  FaTiktok,
  FaFacebookF,
  FaInstagram,
  FaSnapchatGhost,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // For X/Twitter
import { MdOutlineEmail } from "react-icons/md";
import { Link } from "react-router-dom";

const Footer = () => {
  const logoUrl =
    "https://res.cloudinary.com/dcbnfague/image/upload/v1746947006/309476c26cbd82c581a0c6441cd826d02e5027b6_cmdkpr.png";

  const contactItems = [
    {
      icon: <FaWhatsapp />,
      text: "+066555170637",
      href: "https://wa.me/066555170637",
    },
    { icon: <FaPhoneAlt />, text: "+066555170637", href: "tel:+066555170637" },
    {
      icon: <MdOutlineEmail />,
      text: "ecommerce@aljameelfood.com",
      href: "mailto:ecommerce@aljameelfood.com",
    },
  ];

  const sectionLinks = [
    { text: "الرئيسية", href: "/" },
    { text: "من نحن", href: "/about" },
    { text: "خدماتنا", href: "/services" },
    { text: "من اعمالنا", href: "/portfolio" },
    { text: "المدونة", href: "/blog" },
    { text: "باقاتنا والاسعار", href: "/packages" },
    { text: "تواصل معنا", href: "/contact" },
  ];

  const socialLinks = [
    { icon: <FaYoutube />, href: "#", label: "YouTube" },
    { icon: <FaTiktok />, href: "#", label: "TikTok" },
    { icon: <FaFacebookF />, href: "#", label: "Facebook" },
    { icon: <FaXTwitter />, href: "#", label: "X (Twitter)" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
  ];

  return (
    <footer dir="rtl">
      {/* Main Footer Content */}
      <div className="bg-[#fdd1d8] text-gray-800 py-10 md:py-16">
        <div className="container  mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-16 gap-8 text-right">
            {/* Column 1: Contact Us */}
            <div className="md:col-span-2 lg:col-span-1">
              <div className="mb-4 flex">
                <img
                  src={logoUrl}
                  alt="WeddingGo Logo"
                  className="h-16 w-auto"
                />
              </div>
              <p className="leading-relaxed mb-6 text-gray-700">
                نحن موقع متخصص في تقديم خدمات تنظيم الزفاف الشاملة لكافة
                التفاصيل من قاعة الحفل والتصوير و الزفة والموسيقى و الديكور
                الخاص والكوشة. تنظيم الحفل كامل مع أفضل الفرق المدربة ولدينا
                العديد من الباقات التي ستسهل عليك تنظيم يوم زفافك.
              </p>
              <div className="flex space-x-3">
                {" "}
                {/* space-x-reverse for RTL */}
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="bg-white text-black hover:bg-gray-200 transition-colors rounded-full p-2.5 text-lg flex items-center justify-center"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Sections */}
            <div className="lg: ps-8">
              <h3 className="text-xl font-bold mb-4">الأقسام</h3>
              <ul className="space-y-2">
                {sectionLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="hover:text-pink-700 transition-colors"
                    >
                      <span className="ml-1"></span> {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Logo, Description, Social Icons */}
            <div className="lg: ps-8">
              <h3 className="text-xl font-bold mb-4">تواصل معنا</h3>
              <ul className="space-y-3">
                {contactItems.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center hover:text-pink-700 transition-colors"
                    >
                      <span className="ml-2 text-xl">{item.icon}</span>
                      <span className="text-lg">{item.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-white text-center py-4 text-sm text-gray-600">
        جميع الحقوق محفوظة. WeddingGo © 2025
      </div>
    </footer>
  );
};

export default Footer;
