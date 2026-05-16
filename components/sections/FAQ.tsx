"use client";

import { motion } from "framer-motion";
import { FAQ } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { fadeInUp, defaultViewport } from "@/lib/animations";

export function FAQSection() {
  return (
    <section id="faq" className="section-padding scroll-mt-24 bg-slate-50">
      <div className="container-custom">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know before your visit. Can't find your answer? Call us anytime."
        />
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-3xl"
        >
          <FAQAccordion items={FAQ} />
        </motion.div>
      </div>
    </section>
  );
}
