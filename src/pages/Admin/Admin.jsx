import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle, FaClock } from "react-icons/fa";
import {
  MdPendingActions,
  MdRoomService,
  MdRestaurantMenu,
  MdDashboard,
} from "react-icons/md";
import { GoSidebarExpand, GoSidebarCollapse } from "react-icons/go";
import { IoIosNotifications } from "react-icons/io";
import { RiAdminFill } from "react-icons/ri";
import logo from "../../assets/logo.png";

function Aside({ collapsed, setCollapsed }) {
  const location = useLocation();

  const dashboardItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: <MdDashboard className="text-xl" />,
    },
    {
      name: "Active Orders",
      href: "/admin/orders",
      icon: <MdPendingActions className="text-xl" />,
    },
    {
      name: "Preparing",
      href: "/admin/preparing",
      icon: <FaClock className="text-xl" />,
    },
    {
      name: "Ready To Serve",
      href: "/admin/ready",
      icon: <MdRoomService className="text-xl" />,
    },
    {
      name: "Completed",
      href: "/admin/completed",
      icon: <FaCheckCircle className="text-xl" />,
    },
    {
      name: "Menu Management",
      href: "/admin/menu",
      icon: <MdRestaurantMenu className="text-xl" />,
    },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`flex flex-col h-screen bg-[#1a1f2e] text-white transition-all duration-300 fixed top-0 left-0 z-50 shadow-2xl ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        {/* Logo */}
        <div
          className={`h-16 flex items-center px-4 border-b border-white/10 ${collapsed ? "justify-center" : "gap-3"}`}
        >
          <img src={logo} alt="logo" className="w-8 h-8 rounded-full" />
          {!collapsed && (
            <div>
              <p className="font-bold text-sm text-white">FoodApp</p>
              <p className="text-[10px] text-orange-400 uppercase tracking-widest">
                Admin Panel
              </p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {!collapsed && (
            <p className="px-4 mb-2 text-[10px] text-gray-500 uppercase tracking-widest">
              Main Menu
            </p>
          )}
          <ul className="flex flex-col gap-1 px-2">
            {dashboardItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all duration-200 group
                      ${
                        isActive
                          ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                          : "text-gray-400 hover:bg-white/10 hover:text-white"
                      } ${collapsed ? "justify-center" : ""}`}
                  >
                    <span
                      className={`${isActive ? "text-white" : "text-gray-400 group-hover:text-orange-400"}`}
                    >
                      {item.icon}
                    </span>
                    {!collapsed && (
                      <span className="text-sm font-medium">{item.name}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Admin profile at bottom */}
        <div
          className={`h-16 border-t border-white/10 flex items-center px-4 gap-3 ${collapsed ? "justify-center" : ""}`}
        >
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
            <RiAdminFill className="text-white text-sm" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold text-white">Admin</p>
              <p className="text-[10px] text-gray-400">admin@foodapp.com</p>
            </div>
          )}
        </div>
      </aside>

      {/* Top Header */}
      <header
        className={`fixed top-0 right-0 z-40 h-16 bg-white border-b border-gray-100 text-gray-800 px-6 flex items-center justify-between shadow-sm transition-all duration-300 ${
          collapsed ? "left-16" : "left-60"
        }`}
      >
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCollapsed((prev) => !prev)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-all"
          >
            {collapsed ? (
              <GoSidebarCollapse className="text-xl text-gray-600" />
            ) : (
              <GoSidebarExpand className="text-xl text-gray-600" />
            )}
          </button>
          <div>
            <h1 className="font-bold text-gray-800">Dashboard</h1>
            <p className="text-xs text-gray-400">Welcome back, Admin</p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-all">
            <IoIosNotifications className="text-xl text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
          </button>
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
            <RiAdminFill className="text-white text-sm" />
          </div>
        </div>
      </header>
    </>
  );
}

export default Aside;
