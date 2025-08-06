import React from "react";
import { useUser } from "../../components/UserContext";
import { useContext } from "react";
import { SidebarContext } from "../context/SidebarContext";

const Header = () => {
  const { user } = useUser();
  const { isMenuOpen, toggleMenu } = useContext(SidebarContext);

  return (
    <header className="bg-rose-50 p-4 py-6 shadow">
      <div className="container mx-auto flex justify-between items-center">
        {/* Left side: Title and mobile menu button */}
        <div className="flex items-center">
          {/* Mobile menu button - only visible on mobile */}
          <button
            onClick={toggleMenu}
            className="md:hidden ml-4 text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
          >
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
          <h1 className="text-2xl font-bold text-gray-800">
            {user?.userType === "user"
              ? "لوحة تحكم المستخدم"
              : "لوحة تحكم البائع"}
          </h1>
        </div>
        {/* Right side: User info */}
        <div className="flex items-center space-x-2 me-2">
          <img
            src={user?.profilePic || "/default-avatar.svg"}
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-gray-800 font-semibold">{user?.name}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
