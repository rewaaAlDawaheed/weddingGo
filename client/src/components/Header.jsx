import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "./UserContext";

const Header = ({ handleLogout }) => {
  const { user } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navItems = [
    { name: "الرئيسية", path: "/" },
    { name: "من نحن", path: "/about" },
    { name: "خدماتنا", path: "/services" },
    { name: "من اعمالنا", path: "/portfolio" },
    { name: "المدونة", path: "/blog" },
    { name: "باقاتنا والاسعار", path: "/packages" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  const profileMenuItems =
    user?.userType === "user"
      ? [
          { name: "سلة المشتريات", path: "/cart" },
          { name: "طلباتي", path: "/dashboard/user-orders" },
          { name: "تقيماتي", path: "/dashboard/user-reviews" },
          { name: "الإعدادات", path: "/dashboard/settings" },
        ]
      : [
          { name: "لوحة التحكم", path: "/dashboard" },
          { name: "الطلبات", path: "/dashboard/orders" },
          { name: "الإعدادات", path: "/dashboard/settings" },
        ];

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50" dir="rtl">
      <div className="container  mx-auto py-2 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img
                className="h-10 w-auto"
                src="https://res.cloudinary.com/dcbnfague/image/upload/v1746947006/309476c26cbd82c581a0c6441cd826d02e5027b6_cmdkpr.webp"
                alt="Wedding Logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="flex xl:space-x-4 space-x-2">
              {navItems.map((item) => {
                const isActive = window.location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`${
                      isActive ? "text-pink-500" : "text-gray-700"
                    } px-3 py-2 text-sm font-medium transition-colors hover:text-pink-500`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
          <div className="hidden md:block relative">
            {user ? (
              <div
                className="flex items-center cursor-pointer"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                <img
                  src={user?.profilePic || "/default-avatar.svg"}
                  alt={user?.name}
                  className="w-9 h-9 rounded-full object-cover me-2"
                />
                <span className="text-gray-800 font-semibold">
                  {user?.name}
                </span>
                {isProfileMenuOpen && (
                  <div className="absolute top-12 right-0 mt-3 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    {profileMenuItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsProfileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsProfileMenuOpen(false);
                      }}
                      className="block w-full text-right px-4 py-2 mb-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                    >
                      تسجيل الخروج
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-custom-pink text-pink-500-text px-8 py-3 rounded-md text-sm font-medium hover:bg-pink-200 transition-colors"
              >
                تسجيل الدخول
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                setIsProfileMenuOpen(false);
              }}
              className="cursor-pointer inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-pink-500 hover:bg-pink-50 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
            {user && (
              <div className="relative">
                <img
                  src={user?.profilePic || "/default-avatar.svg"}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full object-cover cursor-pointer"
                  onClick={() => {
                    setIsProfileMenuOpen(!isProfileMenuOpen);
                    setIsMenuOpen(false);
                  }}
                />
                {isProfileMenuOpen && (
                  <div className="absolute top-12 left-0 mt-4 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    {profileMenuItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-right"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          setIsMenuOpen(false);
                        }}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsProfileMenuOpen(false);
                        setIsMenuOpen(false);
                      }}
                      className="cursor-pointer block w-full text-right px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      تسجيل الخروج
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = window.location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`${
                    isActive ? "text-pink-500" : "text-gray-700"
                  } hover:text-pink-500 block px-3 py-2 text-base font-medium text-right`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
            {/* Mobile profile menu is handled within the profile pic div */}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
