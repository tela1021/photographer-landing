"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView as useFramerInView } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsSectionProps {
  stats?: StatItem[];
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useFramerInView(ref, { margin: "-50px", once: true });

  useEffect(() => {
    if (!isInView || !ref.current) return;

    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(eased * target);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function StatsSection({
  stats = [
    { value: 500, suffix: "+", label: "Shoots Completed" },
    { value: 12, suffix: "", label: "Years of Experience" },
    { value: 50000, suffix: "+", label: "Photos Delivered" },
    { value: 200, suffix: "+", label: "Happy Clients" },
  ],
}: StatsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useFramerInView(sectionRef, { margin: "-100px", once: true });

  return (
    <section ref={sectionRef} className="relative py-[var(--spacing-section)] px-[var(--spacing-container)]">
      {/* Background reveal */}
      <motion.div
        className="absolute inset-0 bg-surface-elevated"
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={isInView ? { clipPath: "circle(150% at 50% 50%)" } : {}}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="text-[clamp(2.5rem,8vw,6rem)] font-display font-black text-accent leading-none mb-2">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-text-muted text-sm md:text-base tracking-widest uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
