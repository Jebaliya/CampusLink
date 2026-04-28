import { motion } from "framer-motion";
import {
  Code,
  Shield,
  Brain,
  Mic,
  Smartphone,
  Search,
  Plane,
  Mountain,
  Music,
  Camera,
  Heart,
  Palette,
  ChefHat,
  Calendar,
  Briefcase,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ClubNotificationBell from "./ClubNotificationBell";

const clubDescriptions = {
  "Developers Student Club":
    "A community for student developers to collaborate on projects and learn modern software skills.",
  "The Cyber Alliance (TCA)":
    "Focused on cybersecurity, ethical hacking, and hands-on defense exercises for aspiring security professionals.",
  "AI Forum":
    "Explores artificial intelligence trends, research, and practical AI project development in university settings.",
  "Speak to Lead!!":
    "Builds public speaking, leadership, and presentation skills through workshops and speaking events.",
  "Mobile Application Developer Club":
    "Designs and builds mobile applications while sharing best practices for iOS and Android development.",
  "Cyber Forensics Club":
    "Studies digital forensics, incident analysis, and evidence recovery from compromised systems.",
  "Drone Club":
    "Provides training and projects around drone technology, flight operations, and aerial photography.",
  "Outdoor Activities Club":
    "Organizes outdoor adventures, team-building trips, and recreational events for students.",
  "Qalavant Club":
    "Celebrates music and performance art through concerts, rehearsals, and cultural showcases.",
  "Pixelverse Cinematography Club":
    "Supports filmmaking, editing, and visual storytelling with workshops and student productions.",
  "Dhrupad Club":
    "Promotes classical music with practice sessions, vocal training, and cultural music performances.",
  "Natanam Club":
    "Focuses on dance, choreography, and stagecraft for classical and modern dance styles.",
  "Pakwaan Cooking Club":
    "Brings together food lovers to explore cooking, recipes, and culinary creativity.",
  "Eventique Club":
    "Plans and executes campus events, festivals, and student activities with creative event design.",
  "Aakriti Art & Craft Club":
    "Encourages visual arts, crafts, and creative expression through workshops and exhibitions.",
  "IncuBeta Club":
    "Supports entrepreneurship, innovation, and startup ideas through mentorship and incubation events.",
};

const getClubIcon = (name) => {
  const iconMap = {
    "Developers Student Club": Code,
    "The Cyber Alliance (TCA)": Shield,
    "AI Forum": Brain,
    "Speak to Lead!!": Mic,
    "Mobile Application Developer Club": Smartphone,
    "Cyber Forensics Club": Search,
    "Drone Club": Plane,
    "Outdoor Activities Club": Mountain,
    "Qalavant Club": Music,
    "Pixelverse Cinematography Club": Camera,
    "Dhrupad Club": Heart,
    "Natanam Club": Zap,
    "Pakwaan Cooking Club": ChefHat,
    "Eventique Club": Calendar,
    "Aakriti Art & Craft Club": Palette,
    "IncuBeta Club": Briefcase,
  };
  return iconMap[name] || Code;
};

const ClubCard = ({ club, onJoin, onSelect }) => {
  const description =
    club.description ||
    clubDescriptions[club.name] ||
    "Join this club to explore new activities and connect with peers.";
  const IconComponent = getClubIcon(club.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => onSelect?.(club)}
      className="group h-full cursor-pointer"
    >
      <Card className="glass-card flex h-full flex-col justify-between p-6 shadow-sm transition-all duration-300 hover:shadow-2xl z-0">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <motion.div
              className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-secondary text-2xl text-white shadow-md"
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <IconComponent size={24} />
            </motion.div>
            <div>
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                {club.category || "Other"}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900 group-hover:text-primary transition-colors">
                {club.name}
              </h3>
            </div>
          </div>

          <p className="text-sm leading-6 text-slate-600">{description}</p>

          <div className="flex flex-wrap gap-2">
            {club.admin && (
              <span className="rounded-full bg-secondary/10 px-3 py-2 text-sm text-secondary">
                Admin: {club.admin.name}
              </span>
            )}
            <span className="rounded-full bg-accent/10 px-3 py-2 text-sm text-accent">
              {club.domain || "General"}
            </span>
          </div>
        </div>

        <div
          className="mt-6 flex items-center justify-between gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          <ClubNotificationBell clubId={club._id} clubName={club.name} />
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onJoin(club);
            }}
            className="rounded-2xl bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            Join
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default ClubCard;
