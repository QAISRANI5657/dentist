"use client";

import { motion } from "framer-motion";
import {
  Award,
  Cpu,
  Heart,
  PhoneCall,
  Wallet,
  Smile,
  type LucideIcon,
} from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Award,
  Cpu,
  Heart,
  PhoneCall,
  Wallet,
  Smile,
};

interface BenefitCardProps {
  title: string;
  description: string;
  icon: string;
}

export function BenefitCard({ title, description, icon }: BenefitCardProps) {
  const Icon = iconMap[icon] ?? Award;

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -4 }}
      className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-md shadow-sky-50 transition-shadow hover:shadow-card-hover"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <div>
        <h3 className="mb-1 font-bold text-slate-900">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
      </div>
    </motion.div>
  );
}
