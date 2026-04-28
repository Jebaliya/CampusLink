import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Users,
  Eye,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import ClubCard from "../components/ClubCard";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [clubMemberships, setClubMemberships] = useState([]);
  const [error, setError] = useState("");
  const [selectedClub, setSelectedClub] = useState(null);
  const [joinConfirmed, setJoinConfirmed] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [joinSuccess, setJoinSuccess] = useState("");
  const [joinMessage, setJoinMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [expandedCategories, setExpandedCategories] = useState({
    "SITAICS Club": false,
    "RRU Core": false,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [clubsResponse, eventsResponse, membershipsResponse] =
          await Promise.all([
            api.get("/clubs"),
            api.get("/events"),
            api.get("/memberships/clubs"),
          ]);

        setClubs(clubsResponse.data);
        setEvents(eventsResponse.data);
        setClubMemberships(membershipsResponse.data.clubMemberships || []);
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Could not load dashboard data.";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const openJoinModal = (club) => {
    setSelectedClub(club);
    setJoinConfirmed(false);
    setJoinError("");
    setJoinSuccess("");
  };

  const closeJoinModal = () => {
    setSelectedClub(null);
    setJoinConfirmed(false);
    setJoinError("");
    setJoinSuccess("");
  };

  const handleJoinSubmit = async (event) => {
    event.preventDefault();
    if (!selectedClub || !joinConfirmed) return;

    try {
      const response = await api.post("/memberships/join", {
        clubId: selectedClub._id,
      });
      setJoinSuccess(
        response.data.message || "Request submitted successfully.",
      );
      setJoinError("");
      setJoinConfirmed(false);
      setTimeout(() => {
        closeJoinModal();
      }, 2002);
    } catch (err) {
      setJoinError(
        err.response?.data?.message || "Unable to submit join request.",
      );
      setJoinSuccess("");
    }
  };

  const selectedClubMembership = selectedClub
    ? clubMemberships.find(
        (membership) => membership.clubName === selectedClub.name,
      )
    : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-8 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="animate-pulse">
            <div className="h-20 bg-white/50 rounded-3xl mb-10"></div>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="h-96 bg-white/50 rounded-3xl"></div>
              <div className="h-96 bg-white/50 rounded-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1400px]">
        <Navbar user={user} active="Dashboard" />

        <div className="grid gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="hidden xl:block">
            <div className="space-y-6">
              <div className="rounded-[32px] border border-slate-200 bg-white shadow-xl p-6">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  Overview
                </p>
                <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                  Hello, {user?.name || "Student"}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Access all club activity, requests, and events from one place.
                </p>
                <div className="mt-6 grid gap-3">
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                      Clubs
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">
                      {clubs.length}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                      Members
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">
                      {clubMemberships.length}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                      Events
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">
                      {events.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white shadow-xl p-6">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  Quick links
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    { label: "Clubs", target: "clubs" },
                    { label: "Members", target: "members" },
                    { label: "Events", target: "events" },
                  ].map((item) => (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => {
                        const element = document.getElementById(item.target);
                        element?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-900 transition hover:border-primary/40 hover:bg-primary/5"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>
          <main className="space-y-10">
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 rounded-3xl bg-red-50 p-5 text-red-700"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-10">
              {/* Clubs Section */}
              <motion.section
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card p-10"
              >
                <div
                  id="clubs"
                  className="mb-8 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                      Clubs
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-slate-600">
                      Browse your university clubs and join communities that
                      match your interests.
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                    <Users size={16} className="mr-2" />
                    {clubs.length} clubs
                  </span>
                </div>

                <div className="space-y-5">
                  {(() => {
                    const groupedClubs = clubs.reduce((acc, club) => {
                      const category = club.category || "Other";
                      if (!acc[category]) acc[category] = [];
                      acc[category].push(club);
                      return acc;
                    }, {});

                    const categoryOrder = ["SITAICS Club", "RRU Core"];
                    const categories = [
                      ...categoryOrder.filter((cat) => groupedClubs[cat]),
                      ...Object.keys(groupedClubs).filter(
                        (cat) => !categoryOrder.includes(cat),
                      ),
                    ];

                    return categories.map((category) => (
                      <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass rounded-3xl p-5"
                      >
                        <motion.button
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          type="button"
                          onClick={() => toggleCategory(category)}
                          className="flex w-full items-center justify-between rounded-2xl bg-white/50 px-5 py-4 text-left transition hover:bg-white/70"
                        >
                          <div>
                            <h3 className="text-lg font-semibold text-slate-900">
                              {category}
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {groupedClubs[category].length} clubs
                            </p>
                          </div>
                          <motion.div
                            animate={{
                              rotate: expandedCategories[category] ? 180 : 0,
                            }}
                            transition={{ duration: 0.3 }}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"
                          >
                            <ChevronDown size={20} />
                          </motion.div>
                        </motion.button>

                        <AnimatePresence>
                          {expandedCategories[category] && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="mt-4 grid gap-5 md:grid-cols-2 overflow-visible"
                            >
                              {groupedClubs[category].map((club, index) => (
                                <motion.div
                                  key={club._id}
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                >
                                  <ClubCard
                                    club={club}
                                    onSelect={openJoinModal}
                                    onJoin={openJoinModal}
                                  />
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ));
                  })()}
                </div>
              </motion.section>

              {/* Members Section */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                id="members"
                className="glass-card p-10"
              >
                <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">
                      Members
                    </h2>
                    <p className="mt-2 text-slate-600">
                      Club-wise member roles with President, Vice President, and
                      Member details.
                    </p>
                  </div>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-sm text-accent">
                    {clubMemberships.length} clubs
                  </span>
                </div>

                {clubMemberships.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <Users size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No member details are available yet.</p>
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {clubMemberships.map((club, index) => (
                      <motion.div
                        key={club.clubId}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="glass rounded-3xl p-6"
                      >
                        <div className="mb-4 flex items-center justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-semibold text-slate-900">
                              {club.clubName}
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {club.members.length} members
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {["President", "Vice President", "Member"].map(
                            (role) => {
                              const membersForRole = club.members.filter(
                                (member) => member.role === role,
                              );

                              return (
                                <div
                                  key={`${club.clubId}-${role}`}
                                  className="rounded-2xl bg-white/50 p-3"
                                >
                                  <h4 className="text-sm font-semibold text-slate-900 mb-2">
                                    {role}
                                  </h4>
                                  {membersForRole.length === 0 ? (
                                    <p className="text-xs text-slate-500">
                                      No {role.toLowerCase()} assigned
                                    </p>
                                  ) : (
                                    <div className="space-y-2">
                                      {membersForRole.map((member) => (
                                        <div
                                          key={member.id}
                                          className="rounded-xl bg-white/70 p-2 text-xs"
                                        >
                                          <p className="font-medium text-slate-900">
                                            {member.name}
                                          </p>
                                          <p className="text-slate-500">
                                            {member.email}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            },
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.section>

              {/* Upcoming Events Section */}
              <motion.section
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass-card p-10"
              >
                <div
                  id="events"
                  className="mb-6 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">
                      Upcoming Events
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Stay updated with the latest club activities
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-secondary/10 px-3 py-1 text-sm text-secondary">
                      {events.length} events
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-secondary text-sm px-4 py-2"
                    >
                      <Eye size={16} className="mr-2" />
                      View All
                    </motion.button>
                  </div>
                </div>
                <div className="grid gap-6 xl:grid-cols-2">
                  {events.map((event, index) => (
                    <motion.article
                      key={event._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="glass rounded-3xl p-6 shadow-sm transition-all duration-300 hover:shadow-xl"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-slate-900 mb-2">
                            {event.title}
                          </h3>
                          <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                            {event.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                              <Calendar size={14} className="mr-1" />
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span className="inline-flex items-center rounded-full bg-secondary/10 px-3 py-1 text-sm text-secondary">
                              <MapPin size={14} className="mr-1" />
                              {event.location || "Online"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                  {events.length === 0 && (
                    <div className="text-center py-8 text-slate-500">
                      <Calendar size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No upcoming events</p>
                    </div>
                  )}
                </div>
              </motion.section>
            </div>
          </main>
        </div>
      </div>

      {/* Join Modal */}
      <AnimatePresence>
        {selectedClub && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-6 py-10 backdrop-blur-xl"
            onClick={closeJoinModal}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-slate-200 bg-white/95 shadow-2xl shadow-slate-900/20 backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute right-4 top-4 rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-100">
                <button
                  onClick={closeJoinModal}
                  className="text-xl font-medium leading-none"
                >
                  ✕
                </button>
              </div>

              <div className="px-8 py-12 lg:px-12">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                      Club join request
                    </p>
                    <h2 className="mt-4 text-4xl font-semibold text-slate-900">
                      Join {selectedClub.name}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                      Send a membership request to the club admin and receive
                      updates if approved.
                    </p>
                  </div>

                  <form onSubmit={handleJoinSubmit} className="space-y-6">
                    <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-6">
                      <label className="flex items-start gap-4">
                        <input
                          type="checkbox"
                          id="joinConfirm"
                          checked={joinConfirmed}
                          onChange={(e) => setJoinConfirmed(e.target.checked)}
                          className="mt-1 h-5 w-5 rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
                        />
                        <span className="text-sm font-medium text-slate-900">
                          I want to join this club and receive updates.
                        </span>
                      </label>
                    </div>

                    {joinError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-red-500"
                      >
                        {joinError}
                      </motion.p>
                    )}
                    {joinSuccess && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-emerald-500"
                      >
                        {joinSuccess}
                      </motion.p>
                    )}

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={closeJoinModal}
                        className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: joinConfirmed ? 1.05 : 1 }}
                        whileTap={{ scale: joinConfirmed ? 0.95 : 1 }}
                        type="submit"
                        disabled={!joinConfirmed}
                        className={`rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition ${
                          !joinConfirmed
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-cyan-400"
                        }`}
                      >
                        Send Request
                      </motion.button>
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
