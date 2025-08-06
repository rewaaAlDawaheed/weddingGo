import { TbArrowsShuffle, TbReportAnalytics } from "react-icons/tb";
import { FaTheaterMasks } from "react-icons/fa";
import { FiAlertCircle, FiSettings } from "react-icons/fi";
import { LuPackage } from "react-icons/lu";
import { GoHome } from "react-icons/go";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BiLogOut } from "react-icons/bi";
import { useUser } from "../../components/UserContext";
import { useContext } from "react";
import { SidebarContext } from "../context/SidebarContext";

const logoUrl =
  "https://res.cloudinary.com/dcbnfague/image/upload/v1746947006/309476c26cbd82c581a0c6441cd826d02e5027b6_cmdkpr.webp";

const Sidebar = () => {
  const { user } = useUser();
  const location = useLocation();
  const { isMenuOpen, toggleMenu } = useContext(SidebarContext);

  const navItems =
    user?.userType === "user"
      ? [
          {
            icon: <GoHome size={24} />,
            text: "طلباتي",
            path: "/dashboard/user-orders",
          },
          {
            icon: <FaTheaterMasks size={24} />,
            text: "مراجعاتي",
            path: "/dashboard/user-reviews",
          },
          {
            icon: <FiSettings size={24} />,
            text: "الإعدادات",
            path: "/dashboard/settings",
          },
        ]
      : [
          { icon: <GoHome size={24} />, text: "الرئيسية", path: "/dashboard" },
          {
            icon: <LuPackage size={24} />,
            text: "إدارة الخدمات",
            path: "/dashboard/services",
          },
          {
            icon: <TbArrowsShuffle size={24} />,
            text: "طلبات العملاء",
            path: "/dashboard/orders",
          },
          {
            icon: <FaTheaterMasks size={24} />,
            text: "التقييمات والمراجعات",
            path: "/dashboard/reviews",
          },
          {
            icon: <FiSettings size={24} />,
            text: "الإعدادات",
            path: "/dashboard/settings",
          },
        ];

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
    navigate("/");
  };

  return (
    <>
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={toggleMenu}
        ></div>
      )}
      <div
        className={`fixed w-80 bg-white h-screen p-5 pt-8 top-0 shadow-lg transition-all duration-300 z-50 ${
          isMenuOpen ? "right-0" : "-right-80"
        } md:right-0`}
      >
        <Link to={"/"} className="flex justify-center mb-12 mt-6">
          <img src={logoUrl} alt="WeddingGo Logo" className="h-14" />
        </Link>
        <nav>
          <ul>
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={index} className="mb-6">
                  <Link
                    to={item.path}
                    onClick={() => isMenuOpen && toggleMenu()} // Close sidebar on mobile when clicking a link
                    className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                      isActive
                        ? "bg-rose-500 text-white"
                        : "text-gray-700 hover:bg-rose-200"
                    }`}
                  >
                    {item.icon}
                    <span className="mr-4 text-lg font-medium">
                      {item.text}
                    </span>
                  </Link>
                </li>
              );
            })}
            {/* Logout Button */}
            <li className="mb-6">
              <button
                onClick={handleLogout}
                className="cursor-pointer flex items-center p-2 rounded-md transition-colors duration-200 text-gray-700 hover:bg-rose-200 w-full text-right"
              >
                <BiLogOut size={24} />
                <span className="mr-4 text-lg font-medium">تسجيل الخروج</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
