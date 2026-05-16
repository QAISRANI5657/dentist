"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  CircleDot,
  AlignCenter,
  Gem,
  Shield,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  CircleDot,
  AlignCenter,
  Gem,
  Shield,
  HeartPulse,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  index?: number;
}

export function ServiceCard({
  title,
  description,
  icon,
  index = 0,
}: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Sparkles;

  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={cn(
        "group glass-card p-6 transition-shadow hover:shadow-card-hover md:p-8"
      )}
      style={{ transitionDelay: `${index * 0.05}s` }}
    >
      <div className="mb-5 inline-flex rounded-2xl bg-sky-50 p-4 text-sky-600 transition-colors group-hover:bg-sky-500 group-hover:text-white">
        <Icon className="h-7 w-7" aria-hidden />
      </div>
      <h3 className="mb-2 text-xl font-bold text-slate-900">{title}</h3>
      <p className="leading-relaxed text-slate-600">{description}</p>
    </motion.article>
  );
}
