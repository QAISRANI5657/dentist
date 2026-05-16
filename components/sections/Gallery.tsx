"use client";

import { motion } from "framer-motion";
import { GALLERY } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BeforeAfterCard } from "@/components/ui/BeforeAfterCard";
import { staggerContainer, defaultViewport } from "@/lib/animations";

export function Gallery() {
  return (
    <section id="gallery" className="section-padding scroll-mt-24 bg-white">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Smile Gallery"
          title="Real Results, Real Confidence"
          description="Explore transformations from our patients. Every smile tells a story of renewed confidence and expert care."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {GALLERY.map((item) => (
            <BeforeAfterCard
              key={item.id}
              title={item.title}
              category={item.category}
              before={item.before}
              after={item.after}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
