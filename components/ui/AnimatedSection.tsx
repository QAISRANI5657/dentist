"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, defaultViewport } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "motion.section";
}

export function AnimatedSection({
  children,
  className,
  id,
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      variants={fadeInUp}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={defaultViewport}
      className={cn("scroll-mt-24", className)}
    >
      {children}
    </motion.section>
  );
}
