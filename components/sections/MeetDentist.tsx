"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { DENTIST } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { slideInLeft, slideInRight, defaultViewport } from "@/lib/animations";

export function MeetDentist() {
  return (
    <section id="dentist" className="section-padding scroll-mt-24 bg-slate-50">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Meet Your Dentist"
          title="Expert Care Led by Dr. Martinez"
          description="Our lead dentist brings artistry, precision, and a genuine passion for helping patients love their smiles."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-sky-200/40">
              <Image
                src={DENTIST.image}
                alt={DENTIST.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
              />
            </div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <h3 className="font-display text-2xl font-bold text-slate-900 md:text-3xl">
              {DENTIST.name}
            </h3>
            <p className="mt-1 font-medium text-sky-600">{DENTIST.role}</p>
            <p className="mt-6 leading-relaxed text-slate-600">{DENTIST.bio}</p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {DENTIST.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-100 bg-white p-4 text-center shadow-sm"
                >
                  <p className="font-display text-2xl font-bold text-sky-600">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Certifications & Memberships
              </p>
              <ul className="space-y-2">
                {DENTIST.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
