"use client";

import { useRef, useState } from "react";
import { motion, useInView as useFramerInView } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  priceFrom: number;
  icon: string;
}

interface ServicesSectionProps {
  services?: ServiceItem[];
}

export function ServicesSection({
  services = defaultServices,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useFramerInView(sectionRef, { margin: "-100px", once: true });

  return (
    <section ref={sectionRef} className="relative py-[var(--spacing-section)] px-[var(--spacing-container)]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tight mb-4">
            SERVICES
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted text-lg max-w-xl mx-auto">
            Tailored photography experiences for every occasion
          </motion.p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -10, y: x * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="group relative bg-surface-elevated rounded-2xl p-8 overflow-hidden"
    >
      {/* Gradient border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          padding: "2px",
          background: "conic-gradient(from 0deg, #ff3c00, #00d4ff, #ffd600, #ff3c00)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div className="text-4xl mb-6">{service.icon}</div>

        {/* Title */}
        <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-accent transition-colors duration-300">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-text-muted mb-6 leading-relaxed">
          {service.description}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-text-muted text-sm">from</span>
            <span className="text-2xl font-bold text-accent ml-2">${service.priceFrom}</span>
          </div>

          <button className="px-5 py-2 bg-accent text-bg font-semibold rounded-full text-sm hover:bg-accent-secondary transition-colors duration-300">
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}

const defaultServices: ServiceItem[] = [
  {
    id: "1",
    title: "Portrait Sessions",
    description: "Intimate, powerful portraits that capture your essence. Studio or on-location, with professional styling guidance.",
    priceFrom: 350,
    icon: "📸",
  },
  {
    id: "2",
    title: "Wedding Photography",
    description: "Your love story told through cinematic imagery. Full-day coverage with a second shooter and edited gallery.",
    priceFrom: 2500,
    icon: "💍",
  },
  {
    id: "3",
    title: "Commercial & Brand",
    description: "Elevate your brand with striking visual content. Product photography, campaigns, and corporate headshots.",
    priceFrom: 800,
    icon: "🏢",
  },
  {
    id: "4",
    title: "Event Coverage",
    description: "From intimate gatherings to large-scale events. Every moment captured with editorial precision.",
    priceFrom: 500,
    icon: "🎉",
  },
  {
    id: "5",
    title: "Travel & Landscape",
    description: "Fine art prints and licensing available from my global collection. Commissioned destination shoots.",
    priceFrom: 1500,
    icon: "🌍",
  },
  {
    id: "6",
    title: "Photo Editing",
    description: "Professional retouching and color grading for your existing photos. Transform good shots into masterpieces.",
    priceFrom: 150,
    icon: "🎨",
  },
];
