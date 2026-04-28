import { motion } from "framer-motion";
import { Bell, CheckCircle2 } from "lucide-react";
import ClubNotificationBell from "./ClubNotificationBell";

const NotificationDropdown = ({
  clubId,
  clubName,
  notifications,
  loading,
  onMarkAsRead,
  onRefresh,
}) => {
  const formatTime = (date) => {
    const now = new Date();
    const notifDate = new Date(date);
    const diffMs = now - notifDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return notifDate.toLocaleDateString();
  };

  return (
    <div className="w-full max-h-64 overflow-y-auto">
      <ClubNotificationBell clubId={clubId} clubName={clubName} />
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-primary to-secondary text-white p-2 rounded-t-3xl flex items-center justify-between">
        <h3 className="text-xs font-semibold flex items-center gap-1.5">
          <Bell size={14} />
          Notifications
        </h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onRefresh()}
          className="text-white/80 hover:text-white transition-colors"
          title="Refresh"
        >
          ↻
        </motion.button>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-slate-100">
        {loading ? (
          <div className="p-3 text-center text-slate-500">
            <div className="animate-pulse space-y-1.5">
              <div className="h-2 bg-slate-200 rounded w-3/4 mx-auto"></div>
              <div className="h-1.5 bg-slate-200 rounded w-1/2 mx-auto"></div>
              <div className="h-1.5 bg-slate-200 rounded w-2/3 mx-auto"></div>
            </div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-3 text-center text-slate-500">
            <Bell size={20} className="mx-auto mb-1.5 opacity-50" />
            <p className="text-[10px]">No notifications yet</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <motion.button
              key={notification._id}
              onClick={() => onMarkAsRead(notification._id)}
              className={`w-full text-left p-2 transition-all duration-200 ${
                notification.isRead
                  ? "bg-white hover:bg-slate-50"
                  : "bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-l-4 border-primary"
              }`}
              whileHover={{ x: 2 }}
            >
              <div className="flex items-start justify-between gap-1.5">
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <p className="text-xs font-semibold text-slate-900">
                      {notification.title}
                    </p>
                    {!notification.isRead && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-1 h-1 bg-primary rounded-full"
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-600">
                    <span className="inline-flex items-center px-1 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      🏛️ {notification.clubId?.name}
                    </span>
                    <span className="inline-flex items-center px-1 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      📅 {formatTime(notification.createdAt)}
                    </span>
                  </div>
                </div>
                {!notification.isRead && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex-shrink-0"
                  >
                    <div className="w-3 h-3 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-[8px]">●</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.button>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
