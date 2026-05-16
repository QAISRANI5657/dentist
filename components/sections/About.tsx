"use client";

import { motion } from "framer-motion";
import { ABOUT } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { staggerContainer, fadeInUp, defaultViewport } from "@/lib/animations";

export function About() {
  return (
    <section id="about" className="section-padding scroll-mt-24 bg-white">
      <div className="container-custom">
        <SectionHeader
          eyebrow={ABOUT.eyebrow}
          title={ABOUT.title}
          description={ABOUT.description}
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="text-lg leading-relaxed text-slate-600"
          >
            {ABOUT.story}
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="space-y-4"
          >
            {ABOUT.values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="glass-card p-6"
              >
                <h3 className="mb-2 font-bold text-slate-900">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-16 grid gap-6 sm:grid-cols-3"
        >
          {ABOUT.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 p-8 text-center text-white shadow-lg shadow-sky-500/25"
            >
              <p className="font-display text-4xl font-bold">{stat.value}</p>
              <p className="mt-1 text-sky-100">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
