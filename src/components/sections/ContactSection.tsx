"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { siteConfig } from "@/config/site";

interface ContactSectionProps {
  email?: string;
  phone?: string;
  address?: string;
}

export function ContactSection({
  email = siteConfig.email,
  phone = siteConfig.phone,
  address = siteConfig.address,
}: ContactSectionProps) {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("loading");

    // Simulate form submission (replace with actual Server Action)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormState("success");

    // Reset after showing success
    setTimeout(() => {
      setFormState("idle");
      formRef.current?.reset();
    }, 3000);
  };

  return (
    <section className="relative py-[var(--spacing-section)] px-[var(--spacing-container)]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tight mb-4">
            LET&apos;S CREATE
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted text-lg max-w-xl mx-auto">
            Ready to bring your vision to life? Get in touch and let&apos;s plan something extraordinary.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Name field */}
            <motion.div variants={fadeInUp} className="relative">
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder=" "
                className="peer w-full bg-surface-elevated border-b-2 border-white/10 focus:border-accent outline-none py-4 px-0 text-text placeholder-transparent transition-colors duration-300"
              />
              <label
                htmlFor="name"
                className="absolute left-0 top-4 text-text-muted transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Your Name
              </label>
            </motion.div>

            {/* Email field */}
            <motion.div variants={fadeInUp} className="relative">
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder=" "
                className="peer w-full bg-surface-elevated border-b-2 border-white/10 focus:border-accent outline-none py-4 px-0 text-text placeholder-transparent transition-colors duration-300"
              />
              <label
                htmlFor="email"
                className="absolute left-0 top-4 text-text-muted transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Email Address
              </label>
            </motion.div>

            {/* Shoot type */}
            <motion.div variants={fadeInUp} className="relative">
              <select
                id="shootType"
                name="shootType"
                defaultValue=""
                className="w-full bg-surface-elevated border-b-2 border-white/10 focus:border-accent outline-none py-4 px-0 text-text transition-colors duration-300 appearance-none cursor-pointer"
              >
                <option value="" disabled className="bg-surface-elevated">Select shoot type</option>
                <option value="portrait" className="bg-surface-elevated">Portrait Session</option>
                <option value="wedding" className="bg-surface-elevated">Wedding Photography</option>
                <option value="commercial" className="bg-surface-elevated">Commercial / Brand</option>
                <option value="event" className="bg-surface-elevated">Event Coverage</option>
                <option value="other" className="bg-surface-elevated">Other</option>
              </select>
            </motion.div>

            {/* Message */}
            <motion.div variants={fadeInUp} className="relative">
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder=" "
                className="peer w-full bg-surface-elevated border-b-2 border-white/10 focus:border-accent outline-none py-4 px-0 text-text placeholder-transparent transition-colors duration-300 resize-none"
              />
              <label
                htmlFor="message"
                className="absolute left-0 top-4 text-text-muted transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Tell me about your vision
              </label>
            </motion.div>

            {/* Submit button */}
            <motion.div variants={fadeInUp}>
              <MagneticButton
                type="submit"
                disabled={formState === "loading" || formState === "success"}
              >
                <span className="block w-full py-4 bg-accent text-bg font-bold text-lg rounded-full transition-all duration-300 hover:bg-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden">
                  {formState === "idle" && "Send Message"}
                  {formState === "loading" && (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  )}
                  {formState === "success" && (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent!
                    </span>
                  )}
                  {formState === "error" && "Something went wrong. Try again."}
                </span>
              </MagneticButton>
            </motion.div>
          </motion.form>

          {/* Contact info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-display font-bold mb-4">Contact Details</h3>
              <div className="space-y-4 text-text-muted">
                <p>
                  <span className="text-text font-medium">Email:</span>{" "}
                  <a href={`mailto:${email}`} className="hover:text-accent transition-colors">
                    {email}
                  </a>
                </p>
                <p>
                  <span className="text-text font-medium">Phone:</span>{" "}
                  <a href={`tel:${phone}`} className="hover:text-accent transition-colors">
                    {phone}
                  </a>
                </p>
                <p>
                  <span className="text-text font-medium">Location:</span> {address}
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-display font-bold mb-4">Availability</h3>
              <p className="text-text-muted leading-relaxed">
                Currently accepting bookings for 2026. Destination shoots worldwide.
                Response time: within 24 hours.
              </p>
            </motion.div>

            {/* Map placeholder */}
            <motion.div
              variants={fadeInUp}
              className="w-full h-64 bg-surface-elevated rounded-2xl overflow-hidden relative"
            >
              <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-sm">Moscow, Russia</p>
                  <p className="text-xs opacity-50 mt-1">Map integration — add your API key</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
