import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaUser,
  FaLock,
  FaIdCard,
  FaSignOutAlt,
  FaBell,
} from "react-icons/fa";

import UserInfoBar from "./UserDetails";
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [notifications] = useState([
    { id: 1, message: "Your compliance form has been approved." },
    { id: 2, message: "Password change successful." },
  ]);

  const notificationsRef = useRef(null);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    setLoading(true);
    await logout();
    navigate("/");
    setLoading(false);
  };

  const handleNotificationClick = (notificationId) => {
    // Example of handling notification click
    console.log(`Notification ${notificationId} clicked`);
    setShowNotifications(false); // Close notifications after click
  };

  // Close the dropdown or notification when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
    if (showNotifications) setShowNotifications(false); // Close notifications if opened
  };

  const toggleNotifications = () => {
    setShowNotifications((prev) => !prev);
    if (dropdownOpen) setDropdownOpen(false); // Close dropdown if opened
  };

  return (
    <>
      <nav className="bg-black text-white pr-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <img
            src="/green.png" // Replace with your actual logo path
            alt="Logo"
            className="w-16 h-16  rounded"
          />

          {/* Title */}
          <h1 className="text-xl font-bold cursor-pointer">
            Compliance Management
          </h1>
        </div>

        {/* User and Notifications Section */}
        <div className="flex items-center space-x-4">
          {/* Notifications Icon */}
          <div className="relative" ref={notificationsRef}>
            <button
              onClick={toggleNotifications}
              className="relative p-2 rounded-full hover:bg-gray-700"
            >
              <FaBell className="text-2xl" />
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-[#1a1a1a] text-white rounded-lg shadow-lg z-50 p-3 border border-[#4a4a4a] shadow-[0_0_10px_#4a4a4a]">
                {notifications.length === 0 ? (
                  <div className="px-4 py-2 text-gray-500">
                    No new notifications
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <button
                      key={notification.id}
                      className="flex items-center px-4 py-2 w-full text-left hover:bg-[#333333] rounded-md"
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                      <span>{notification.message}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative" ref={dropdownRef}>
            {user ? (
              <button
                className="flex items-center bg-black rounded-full hover:bg-gray-600 text-white"
                onClick={toggleDropdown}
              >
                {user.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt="Profile"
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <FaUserCircle className="text-3xl" />
                )}
              </button>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
              >
                Login
              </button>
            )}

            {/* User Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#1a1a1a] text-white rounded-lg shadow-lg z-50 transition-all ease-in-out duration-300 opacity-100 border border-[#4a4a4a] shadow-[0_0_10px_#4a4a4a]">
                {/* Profile Info Section */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[#4a4a4a]">
                  {user.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt="Profile"
                      className="w-10 h-10 rounded-full mr-3"
                    />
                  ) : (
                    <FaUserCircle className="text-3xl text-gray-400" />
                  )}
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">
                      {user.name || "Karan Telgad"}
                    </span>
                    <span className="text-xs text-gray-400">
                      {user.email || "karan123@gmail.com"}
                    </span>
                  </div>
                </div>

                {/* Dropdown Items */}
                <button
                  className="flex items-center px-4 py-3 w-full text-left hover:bg-[#333333] transition-colors rounded-md"
                  onClick={() => setShowProfileModal(true)}
                >
                  <FaUser className="mr-3 text-blue-400" /> User Profile
                </button>
                <button
                  className="flex items-center px-4 py-3 w-full text-left hover:bg-[#333333] transition-colors rounded-md"
                  onClick={() => navigate("/change-password")}
                >
                  <FaLock className="mr-3 text-blue-400" /> Change Password
                </button>
                <button
                  className="flex items-center px-4 py-3 w-full text-left hover:bg-[#333333] transition-colors rounded-md"
                  onClick={() => navigate("/virtual-id")}
                >
                  <FaIdCard className="mr-3 text-blue-400" /> Virtual ID Card
                </button>
                <button
                  className="flex items-center px-4 py-3 w-full text-left hover:bg-red-700/40 text-red-500 transition-colors rounded-md"
                  onClick={handleLogout}
                  disabled={loading}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-4 border-t-transparent border-red-500 rounded-full animate-spin mr-3"></div>
                  ) : (
                    <FaSignOutAlt className="mr-3" />
                  )}
                  {loading ? "Logging Out..." : "Log Out"}
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
      <UserInfoBar />
    </>
  );
};

export default Navbar;
