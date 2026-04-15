"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "@/hooks/useInView";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { staggerContainer, slideInLeft, fadeInUp } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  name?: string;
  bio?: string[];
  portraitUrl?: string;
  experience?: string;
}

export function AboutSection({
  name = "ALEX VOLKOV",
  bio = [
    "For over a decade, I've been chasing light — that fleeting moment when everything aligns and a photograph becomes more than an image. It becomes a story, a feeling, a piece of time frozen forever.",
    "My work lives at the intersection of raw emotion and meticulous craft. From the streets of Tokyo to the highlands of Iceland, I seek out the extraordinary hidden within the ordinary.",
    "Every frame I compose is an invitation to see the world differently — to notice the drama in a shadow, the poetry in a gesture, the universe in a single glance.",
  ],
  portraitUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
  experience = "12+ years of visual storytelling",
}: AboutSectionProps) {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const textRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [80, 0]);

  // GSAP text reveal on scroll
  useEffect(() => {
    if (!textRef.current) return;

    const lines = textRef.current.querySelectorAll(".bio-line");
    gsap.fromTo(
      lines,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 40%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative py-[var(--spacing-section)] px-[var(--spacing-container)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Portrait with parallax */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            <ParallaxImage
              src={portraitUrl}
              alt={name}
              parallaxRatio={0.3}
              className="rounded-lg"
              width={600}
              height={800}
            />
            {/* Decorative giant letter */}
            <span
              className="absolute -top-8 -left-8 text-[20vw] font-display font-black text-accent/5 select-none pointer-events-none"
              aria-hidden="true"
            >
              {name[0]}
            </span>
          </motion.div>

          {/* Right: Bio text */}
          <motion.div
            ref={textRef}
            style={{ opacity, y }}
            className="relative z-10"
          >
            <motion.h2
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight mb-8"
            >
              <TextReveal text={name} />
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-accent font-medium mb-8 tracking-wide"
            >
              {experience}
            </motion.p>

            <div className="space-y-6">
              {bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="bio-line text-lg text-text-muted leading-relaxed"
                  style={{ opacity: 0 }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Decorative divider line */}
            <motion.div
              className="mt-10 h-px bg-gradient-to-r from-accent to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Inline TextReveal for this component
function TextReveal({ text }: { text: string }) {
  return (
    <span>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-block mr-[0.3em]">
          {word.split("").map((char, ci) => (
            <motion.span
              key={`${wi}-${ci}`}
              custom={wi * 10 + ci}
              variants={{
                hidden: { opacity: 0, y: 80, rotate: 8 },
                visible: (i: number) => ({
                  opacity: 1,
                  y: 0,
                  rotate: 0,
                  transition: { delay: i * 0.04, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
                }),
              }}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}
