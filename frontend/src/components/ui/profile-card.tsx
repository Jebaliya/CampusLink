'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ChevronUp,
  Globe,
  MousePointer2,
  Flame,
  MapPin,
  Tag,
  Users,
  DollarSign,
  Flag,
  Link as LinkIcon,
  Sparkles,
} from 'lucide-react';

interface ProfileCardProps {
  name: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const springConfig = { type: 'spring', stiffness: 300, damping: 30 } as const;

  return (
    <div className="flex min-h-[500px] w-full items-center justify-center p-4">
      <motion.div
        layout
        transition={springConfig}
        className="w-xs overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] shadow-lg transition-colors duration-500 md:w-sm dark:border-white/10 dark:bg-[#161616]"
      >
        {/* Header Section */}
        <div
          className="flex cursor-pointer items-center justify-between bg-[#F5F5F7] p-3.5 transition-colors dark:bg-[#161616]"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#D8775A] text-[#EFE3DE] shadow-inner">
              <RiClaudeFill size={26} />
            </div>
            <span className="truncate text-[15px] font-semibold text-[#1A1A1A] transition-colors dark:text-[#ededed]">
              {name}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {/* Responsive SVG Graph Fixed */}
            <div className="w-15 sm:w-20">
              <svg viewBox="0 0 80 20" fill="none" className="h-auto w-full">
                <path
                  d="M2 18C15 15 25 5 45 8C65 11 70 2 78 2"
                  stroke="#32BE3E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <motion.div
              animate={{ rotate: isExpanded ? 0 : 180 }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#A9A9AB]/40 bg-[#F5F5F7] text-[#A9A9AB] transition-colors duration-200 hover:text-[#7f7f81] dark:bg-[#1c1c1c]"
            >
              <ChevronUp size={22} />
            </motion.div>
          </div>
        </div>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={springConfig}
              className="shadow-3xl rounded-t-3xl border-t-[1.4px] border-[#E9E8EF] bg-white transition-colors duration-500 dark:border-white/5 dark:bg-[#1c1c1c]"
            >
              <div className="space-y-4 p-5">
                <p className="text-[14px] text-[#666] dark:text-gray-400">
                  No additional information available.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const DataRow = ({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4 py-0.5">
    <div className="flex shrink-0 items-center gap-3 text-[#A1A1A1]">
      {icon}
      <span className="text-[13px] font-medium whitespace-nowrap text-[#71717A] dark:text-gray-400">
        {label}
      </span>
    </div>
    <div className="flex min-w-0 flex-1 justify-end">{children}</div>
  </div>
);