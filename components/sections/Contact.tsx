"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { SITE } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer, defaultViewport } from "@/lib/animations";

export function Contact() {
  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Hi SmileCraft Dental! I'd like to book an appointment."
  )}`;

  return (
    <section id="contact" className="section-padding scroll-mt-24 bg-white">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Contact Us"
          title="Visit Our Austin Studio"
          description="We're conveniently located in South Austin with free parking. Walk-ins welcome for emergencies."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="space-y-4"
          >
            {[
              {
                icon: MapPin,
                title: "Address",
                content: SITE.address.full,
              },
              {
                icon: Phone,
                title: "Phone",
                content: SITE.phone,
                href: `tel:${SITE.phone.replace(/\D/g, "")}`,
              },
              {
                icon: Mail,
                title: "Email",
                content: SITE.email,
                href: `mailto:${SITE.email}`,
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {item.title}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-medium text-slate-900 hover:text-sky-600"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="font-medium text-slate-900">{item.content}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              variants={fadeInUp}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
            >
              <div className="mb-3 flex items-center gap-2">
                <Clock className="h-5 w-5 text-sky-600" />
                <p className="font-semibold text-slate-900">Working Hours</p>
              </div>
              <ul className="space-y-2">
                {SITE.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between text-sm text-slate-600"
                  >
                    <span>{h.day}</span>
                    <span className="font-medium">{h.time}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <Button
              href={whatsappUrl}
              className="w-full justify-center sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </Button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg"
          >
            <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-cyan-50 p-8 text-center lg:aspect-auto lg:min-h-[400px]">
              <MapPin className="mb-4 h-12 w-12 text-sky-500" />
              <p className="mb-2 font-display text-xl font-bold text-slate-900">
                Find Us on the Map
              </p>
              <p className="mb-6 max-w-xs text-slate-600">{SITE.address.full}</p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-600 focus-ring"
              >
                View on Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
