import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  Users,
  Calendar,
  Megaphone,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import api from "../api/api";
import Navbar from "../components/Navbar";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [members, setMembers] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [memberError, setMemberError] = useState("");

  // Announcement form states
  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [announcementMessage, setAnnouncementMessage] = useState("");
  const [selectedClubId, setSelectedClubId] = useState("");
  const [announcementError, setAnnouncementError] = useState("");
  const [announcementSuccess, setAnnouncementSuccess] = useState("");
  const [loadingAnnouncement, setLoadingAnnouncement] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      setLoadingRequests(true);
      try {
        const response = await api.get("/memberships/admin-requests");
        setRequests(response.data.requests || []);
        setClubs(response.data.clubs || []);
      } catch (err) {
        setRequestError(
          err.response?.data?.message || "Failed to load requests.",
        );
      } finally {
        setLoadingRequests(false);
      }
    };

    const fetchMembers = async () => {
      setLoadingMembers(true);
      try {
        const response = await api.get("/memberships/clubs");
        setMembers(response.data.clubMemberships || []);
      } catch (err) {
        setMemberError(
          err.response?.data?.message || "Failed to load members.",
        );
      } finally {
        setLoadingMembers(false);
      }
    };

    fetchRequests();
    fetchMembers();
  }, []);

  const handleUpdateRequest = async (requestId, action) => {
    try {
      await api.post(`/memberships/requests/${requestId}/${action}`);
      setRequests((prev) =>
        prev.filter((request) => request._id !== requestId),
      );
    } catch (err) {
      setRequestError(
        err.response?.data?.message || "Unable to update request.",
      );
    }
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();

    if (!selectedClubId || !announcementTitle || !announcementMessage) {
      setAnnouncementError("All fields are required");
      return;
    }

    setLoadingAnnouncement(true);
    try {
      await api.post("/announcements", {
        clubId: selectedClubId,
        title: announcementTitle,
        message: announcementMessage,
      });

      setAnnouncementSuccess("Announcement created and notifications sent!");
      setAnnouncementTitle("");
      setAnnouncementMessage("");
      setSelectedClubId("");
      setAnnouncementError("");

      setTimeout(() => {
        setAnnouncementSuccess("");
      }, 3000);
    } catch (err) {
      setAnnouncementError(
        err.response?.data?.message || "Failed to create announcement.",
      );
      setAnnouncementSuccess("");
    } finally {
      setLoadingAnnouncement(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <Navbar user={user} active="Dashboard" />

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 glass-card p-8"
        >
          <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="mt-3 text-slate-600">
            Welcome back, {user?.name}. Manage club events and membership
            approvals here.
          </p>
        </motion.section>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <motion.article
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Club Management
                </h2>
                <p className="text-sm text-slate-600">Events & Activities</p>
              </div>
            </div>
            <p className="text-slate-600">
              Create events, approve members, and keep your club running
              smoothly.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-secondary/10">
                <Megaphone className="h-8 w-8 text-secondary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Announcements
                </h2>
                <p className="text-sm text-slate-600">Communication Hub</p>
              </div>
            </div>
            <p className="text-slate-600">
              Post updates to members and track pending join requests from
              students.
            </p>
          </motion.article>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Pending Join Requests */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Pending Join Requests
                </h2>
                <p className="mt-2 text-slate-600">
                  Review student requests for your club and approve or decline
                  them.
                </p>
              </div>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-sm text-accent">
                {loadingRequests ? "Loading..." : `${requests.length} pending`}
              </span>
            </div>

            {requestError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-4 rounded-3xl bg-red-50 p-4 text-sm text-red-600"
              >
                {requestError}
              </motion.div>
            )}

            {requests.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <UserCheck size={48} className="mx-auto mb-4 opacity-50" />
                <p>No pending requests at the moment.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {requests.map((request, index) => (
                  <motion.div
                    key={request._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-3xl p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-slate-500">Club:</span>
                          <span className="font-semibold text-slate-900">
                            {request.club?.name || "Unknown club"}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">
                          {request.user?.name}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {request.user?.email}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Button
                          type="button"
                          variant="default"
                          size="sm"
                          className="flex items-center gap-2"
                          onClick={() =>
                            handleUpdateRequest(request._id, "approve")
                          }
                        >
                          <CheckCircle size={16} />
                          Approve
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          className="flex items-center gap-2"
                          onClick={() =>
                            handleUpdateRequest(request._id, "decline")
                          }
                        >
                          <XCircle size={16} />
                          Decline
                        </Button>
                      </div>
                    </div>
                    {request.message && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-4 rounded-2xl bg-white/70 p-4 text-slate-600"
                      >
                        <p className="text-sm italic">"{request.message}"</p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>

          {/* Members Overview */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Members Overview
                </h2>
                <p className="mt-2 text-slate-600">
                  Current club memberships and roles.
                </p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                {loadingMembers ? "Loading..." : `${members.length} clubs`}
              </span>
            </div>

            {memberError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-4 rounded-3xl bg-red-50 p-4 text-sm text-red-600"
              >
                {memberError}
              </motion.div>
            )}

            {members.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <Users size={48} className="mx-auto mb-4 opacity-50" />
                <p>No member data available.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {members.slice(0, 5).map((club, index) => (
                  <motion.div
                    key={club.clubId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-2xl p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {club.clubName}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {club.members.length} members
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {["President", "Vice President", "Member"].map(
                          (role) => {
                            const count = club.members.filter(
                              (m) => m.role === role,
                            ).length;
                            return count > 0 ? (
                              <span
                                key={role}
                                className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                              >
                                {role}: {count}
                              </span>
                            ) : null;
                          },
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                {members.length > 5 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center pt-4"
                  >
                    <span className="text-sm text-slate-500">
                      And {members.length - 5} more clubs...
                    </span>
                  </motion.div>
                )}
              </div>
            )}
          </motion.section>
        </div>

        {/* Announcement Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-card p-8 mt-8"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
              <Megaphone size={24} className="text-secondary" />
              Create Announcement
            </h2>
            <p className="mt-2 text-slate-600">
              Post an announcement to notify all members of a selected club.
            </p>
          </div>

          <form onSubmit={handleCreateAnnouncement} className="space-y-5">
            {announcementError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl bg-red-50 p-4 text-sm text-red-600"
              >
                {announcementError}
              </motion.div>
            )}

            {announcementSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl bg-green-50 p-4 text-sm text-green-600"
              >
                {announcementSuccess}
              </motion.div>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Select Club *
                </label>
                <select
                  value={selectedClubId}
                  onChange={(e) => setSelectedClubId(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 outline-none focus:border-primary transition-colors"
                >
                  <option value="">Choose a club...</option>
                  {clubs.map((club) => (
                    <option key={club._id} value={club._id}>
                      {club.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="Announcement title..."
                  className="w-full rounded-2xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message *
              </label>
              <textarea
                value={announcementMessage}
                onChange={(e) => setAnnouncementMessage(e.target.value)}
                rows={4}
                placeholder="Write your announcement..."
                className="w-full rounded-2xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-3 justify-end pt-4 sm:flex-row sm:items-center">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setAnnouncementTitle("");
                  setAnnouncementMessage("");
                  setSelectedClubId("");
                  setAnnouncementError("");
                }}
                className="w-full sm:w-auto"
              >
                Clear
              </Button>
              <Button
                type="submit"
                variant="default"
                size="lg"
                className="w-full sm:w-auto"
                disabled={loadingAnnouncement}
              >
                {loadingAnnouncement ? "Posting..." : "Post Announcement"}
              </Button>
            </div>
          </form>
        </motion.section>
      </div>
    </div>
  );
};

export default AdminDashboard;
