"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { staggerContainer, defaultViewport } from "@/lib/animations";

export function Services() {
  return (
    <section id="services" className="section-padding scroll-mt-24 bg-slate-50">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Our Services"
          title="Comprehensive Care for Every Smile"
          description="From preventive visits to complete transformations, our specialists deliver personalized treatments using the latest dental technology."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
