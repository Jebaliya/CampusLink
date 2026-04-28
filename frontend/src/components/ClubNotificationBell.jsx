import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ActivitiesCard } from "@/components/ui/activities-card";
import api from "../api/api";

const ClubNotificationBell = ({ clubId, clubName }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchClubNotifications = async () => {
    setLoading(true);
    try {
      const response = await api.get("/notifications");
      const clubNotifications = response.data.notifications.filter((notif) => {
        const notifClubId = notif.clubId?._id || notif.clubId;
        return String(notifClubId) === String(clubId);
      });
      setNotifications(clubNotifications);

      const unread = clubNotifications.filter((n) => !n.isRead).length;
      setUnreadCount(unread);
    } catch (err) {
      console.error("Failed to fetch club notifications", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClubNotifications();
    const interval = setInterval(fetchClubNotifications, 30000);
    return () => clearInterval(interval);
  }, [clubId]);

  const handleMarkAsRead = async (notificationId) => {
    try {
      await api.patch(`/notifications/${notificationId}/read`);
      fetchClubNotifications();
    } catch (err) {
      console.error("Failed to mark notification as read", err);
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const notifDate = new Date(date);
    const diffMs = now - notifDate;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    return `${Math.floor(diffMins / 60)}h ago`;
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <>
      {/* Bell Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleModal}
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </motion.span>
        )}
      </motion.button>

      {/* Notification Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur-xl overflow-y-auto"
            onClick={toggleModal}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-slate-200 bg-white/95 shadow-2xl shadow-slate-900/20 backdrop-blur-xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute right-6 top-6 rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-100 z-10">
                <button
                  onClick={toggleModal}
                  className="text-2xl font-medium leading-none w-8 h-8 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <div className="px-8 py-10 lg:px-12">
                {/* Header Section */}
                <div className="mb-10 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                      <Bell size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-medium">
                        Club Updates & Announcements
                      </p>
                      <h2 className="text-2xl font-bold tracking-tight text-slate-950 mt-1">
                        {clubName}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 ml-20">
                    {loading
                      ? "Loading announcements..."
                      : notifications.length === 0
                        ? "No announcements yet"
                        : `${unreadCount} unread update${unreadCount !== 1 ? "s" : ""} • ${notifications.length} total`}
                  </p>
                </div>

                {/* Notifications List */}
                <div className="space-y-4 rounded-[32px] border border-slate-200 bg-slate-50/50 p-8 shadow-sm">
                  {loading ? (
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="rounded-2xl bg-white p-6 text-center"
                    >
                      <Bell size={20} className="mx-auto mb-3 text-slate-400" />
                      <p className="text-sm text-slate-600 font-medium">
                        Loading announcements...
                      </p>
                    </motion.div>
                  ) : notifications.length === 0 ? (
                    <div className="rounded-2xl bg-white p-8 text-center">
                      <Bell size={24} className="mx-auto mb-4 text-slate-300" />
                      <p className="text-base text-slate-600 font-medium">
                        No announcements yet
                      </p>
                      <p className="text-sm text-slate-500 mt-2">
                        Check back later for club updates and important
                        announcements.
                      </p>
                    </div>
                  ) : (
                    notifications.map((notif, idx) => (
                      <motion.div
                        key={notif._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => handleMarkAsRead(notif._id)}
                        className={`group rounded-2xl border-2 p-5 cursor-pointer transition-all duration-300 ${
                          notif.isRead
                            ? "border-slate-200 bg-white hover:border-slate-300"
                            : "border-blue-300 bg-blue-50 hover:border-blue-400"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${
                              notif.isRead ? "bg-slate-100" : "bg-blue-200"
                            }`}
                          >
                            <Bell
                              size={20}
                              className={`${
                                notif.isRead
                                  ? "text-slate-500"
                                  : "text-blue-600"
                              }`}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition">
                                  {notif.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                  {notif.message}
                                </p>
                              </div>
                              {!notif.isRead && (
                                <div className="flex-shrink-0 mt-1">
                                  <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                    }}
                                    className="h-3 w-3 rounded-full bg-blue-500"
                                  />
                                </div>
                              )}
                            </div>
                            <p className="mt-3 text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
                              {formatTime(notif.createdAt)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {/* Footer Section */}
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                  <p className="text-xs text-slate-500">
                    Click on notifications to mark them as read
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleModal}
                    className="rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Close Notifications
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ClubNotificationBell;
