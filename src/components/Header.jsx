
import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Bell,
  Menu,
  Sun,
  Moon,
  CheckCheck,
  CalendarCheck,
  Users,
  AlertCircle,
  X,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { toggleTheme } from "../features/settings/settingsSlice";

const pageTitles = {
  "/": "Dashboard",
  "/students": "Student Management",
  "/attendance": "Attendance Management",
  "/analytics": "Analytics",
  "/reports": "Reports",
  "/settings": "Settings",
};

function Header({ onMenuClick }) {
  const location = useLocation();
  const dispatch = useAppDispatch();

  const theme = useAppSelector((state) => state.settings.theme);
  const students = useAppSelector(
    (state) => state.students.students || []
  );
  const attendance = useAppSelector(
    (state) => state.attendance.records || []
  );

  const [showNotifications, setShowNotifications] = useState(false);
  const [readNotifications, setReadNotifications] = useState([]);

  const title = pageTitles[location.pathname] || "CampusTrack";

  const notifications = [
    {
      id: "welcome",
      title: "Welcome to CampusTrack",
      message: "Your attendance management dashboard is ready.",
      icon: CalendarCheck,
      time: "System",
      color: "green",
    },
    {
      id: "students",
      title: "Student database loaded",
      message: `${students.length} students are currently registered.`,
      icon: Users,
      time: "Database",
      color: "blue",
    },
    {
      id: "attendance",
      title: "Attendance overview",
      message:
        attendance.length > 0
          ? `${attendance.length} attendance records are available.`
          : "No attendance records have been added yet.",
      icon: AlertCircle,
      time: "Attendance",
      color: "orange",
    },
  ];

  const unreadCount = notifications.filter(
    (notification) => !readNotifications.includes(notification.id)
  ).length;

  const markAsRead = (id) => {
    setReadNotifications((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  const markAllAsRead = () => {
    setReadNotifications(notifications.map((item) => item.id));
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          className="menu-button"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1>{title}</h1>
          <p>Welcome back! Here's your academic overview.</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-date">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>

        <button
          className="icon-button"
          onClick={() => dispatch(toggleTheme())}
          title="Toggle theme"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={19} />
          ) : (
            <Sun size={19} />
          )}
        </button>

        <div className="notification-wrapper">
          <button
            className={`icon-button notification-button ${
              showNotifications ? "notification-active" : ""
            }`}
            onClick={() => setShowNotifications((previous) => !previous)}
            title="Notifications"
            aria-label="Open notifications"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="notification-count">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-heading">
                <div>
                  <h3>Notifications</h3>
                  <p>{unreadCount} unread notifications</p>
                </div>

                <button
                  className="notification-close"
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                >
                  <X size={17} />
                </button>
              </div>

              <button
                className="mark-all-button"
                onClick={markAllAsRead}
              >
                <CheckCheck size={15} />
                Mark all as read
              </button>

              <div className="notification-list">
                {notifications.map((notification) => {
                  const Icon = notification.icon;
                  const isRead = readNotifications.includes(
                    notification.id
                  );

                  return (
                    <div
                      key={notification.id}
                      className={`notification-item ${
                        isRead ? "read" : "unread"
                      }`}
                    >
                      <div
                        className={`notification-icon ${notification.color}`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className="notification-content">
                        <h4>{notification.title}</h4>
                        <p>{notification.message}</p>
                        <span>{notification.time}</span>

                        {!isRead && (
                          <button
                            className="mark-read-button"
                            onClick={() => markAsRead(notification.id)}
                          >
                            Mark as read
                          </button>
                        )}
                      </div>

                      {!isRead && (
                        <span className="unread-dot" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="notification-footer">
                CampusTrack Notification Center
              </div>
            </div>
          )}
        </div>

        <div className="header-avatar">AD</div>
      </div>
    </header>
  );
}

export default Header;
