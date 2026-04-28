import { motion } from "framer-motion";
import { User, LogOut } from "lucide-react";
import NotificationBell from "./NotificationBell";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = ({ user, active, onSectionChange }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const navItems = ["Dashboard", "Clubs", "Events", "Members"];

  const handleNav = (item) => {
    const slug = item.toLowerCase();

    if (typeof onSectionChange === "function") {
      onSectionChange(item === "Dashboard" ? "all" : slug);
      return;
    }

    if (item === "Dashboard") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(slug);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 mb-10 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm px-4 sm:px-6 py-5"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <motion.div
          className="flex items-center gap-4"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-[24px] bg-accent text-2xl font-semibold text-white shadow-md">
            C
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
              University Club Management
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              CampusLink
            </h1>
          </div>
        </motion.div>

        <Tabs
          value={active}
          onValueChange={handleNav}
          className="flex flex-wrap items-center justify-center gap-3 rounded-full bg-white/50 backdrop-blur-sm px-3 py-2 shadow-inner"
        >
          <TabsList className="bg-transparent">
            {navItems.map((item) => (
              <TabsTrigger
                key={item}
                value={item}
                className="relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 data-[state=active]:text-primary data-[state=active]:bg-primary/10"
              >
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-4">
          <NotificationBell />

          <motion.div
            className="flex items-center gap-4 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 shadow-sm"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {user?.name || "Admin"}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {user?.role === "admin" ? "Manager" : user?.role}
              </p>
            </div>
          </motion.div>

          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 shadow-sm hover:bg-red-100 transition-colors"
            title="Logout"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
