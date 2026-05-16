"use client";

import { motion } from "framer-motion";
import { BENEFITS } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BenefitCard } from "@/components/ui/BenefitCard";
import { staggerContainer, defaultViewport } from "@/lib/animations";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding scroll-mt-24 bg-white">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="The SmileCraft Difference"
          description="We've reimagined the dental experience — combining clinical excellence with the warmth and attention you deserve at every visit."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BENEFITS.map((benefit) => (
            <BenefitCard
              key={benefit.title}
              title={benefit.title}
              description={benefit.description}
              icon={benefit.icon}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
