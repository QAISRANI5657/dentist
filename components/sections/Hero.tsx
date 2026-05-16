"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HERO } from "@/lib/constants";
import { fadeInUp, slideInLeft, slideInRight } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export function Hero() {
  return (
    <section
      id="home"
      className="gradient-hero relative min-h-screen scroll-mt-24 overflow-hidden pt-24 md:pt-28"
    >
      <FloatingShapes />
      <div className="container-custom relative grid items-center gap-12 pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-28">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-sky-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {HERO.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            {HERO.headline}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {HERO.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={HERO.primaryCta.href} size="lg">
              {HERO.primaryCta.label}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href={HERO.secondaryCta.href} variant="outline" size="lg">
              {HERO.secondaryCta.label}
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-6">
            {HERO.stats.map((stat) => (
              <li key={stat.label}>
                <p className="font-display text-2xl font-bold text-sky-600">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-2">
            {[
              "Same-day emergency appointments",
              "Flexible financing available",
              "Family-friendly care for all ages",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-sky-200/50 ring-1 ring-slate-200/50 lg:aspect-square">
            <Image
              src={HERO.image}
              alt={HERO.imageAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
            />
          </div>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -left-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl md:-left-8"
          >
            <p className="text-3xl font-bold text-sky-600">4.9★</p>
            <p className="text-sm text-slate-600">Rated by 380+ patients</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
