"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { BOOKING_SERVICES } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { fadeInUp, defaultViewport } from "@/lib/animations";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  date?: string;
}

export function Booking() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email";
    }
    if (!form.phone.trim()) next.phone = "Phone is required";
    if (!form.service) next.service = "Please select a service";
    if (!form.date) next.date = "Please select a date";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="booking" className="section-padding scroll-mt-24 bg-white">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Book Appointment"
          title="Schedule Your Visit Today"
          description="Fill out the form below and our team will confirm your appointment within one business day. No commitment required."
        />

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-2xl"
        >
          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
              <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-500" />
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Appointment Request Received!
              </h3>
              <p className="mt-3 text-slate-600">
                Thank you, {form.name}. We&apos;ll contact you at {form.email}{" "}
                within 24 hours to confirm your {form.date} appointment.
              </p>
              <Button
                className="mt-6"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    service: "",
                    date: "",
                    message: "",
                  });
                }}
              >
                Book Another Appointment
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-card space-y-5 p-8 md:p-10"
              noValidate
            >
              <div className="mb-2 flex items-center gap-3 rounded-xl bg-sky-50 p-4 text-sky-800">
                <CalendarCheck className="h-6 w-6 shrink-0" />
                <p className="text-sm">
                  New patients welcome. Emergency same-day slots available.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  error={errors.name}
                  placeholder="Jane Smith"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  error={errors.email}
                  placeholder="jane@email.com"
                  required
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  error={errors.phone}
                  placeholder="+92 336 3458484"
                  required
                />
                <Select
                  label="Service"
                  name="service"
                  options={BOOKING_SERVICES}
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  error={errors.service}
                  placeholder="Select a service"
                />
              </div>

              <Input
                label="Preferred Date"
                name="date"
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                error={errors.date}
                min={new Date().toISOString().split("T")[0]}
                required
              />

              <Textarea
                label="Message (Optional)"
                name="message"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Tell us about your dental goals or concerns..."
              />

              <Button type="submit" size="lg" className="w-full justify-center">
                Book Appointment
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
