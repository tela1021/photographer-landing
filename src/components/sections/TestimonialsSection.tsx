"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { staggerContainer, fadeInUp } from "@/lib/animations";

interface TestimonialItem {
  id: string;
  clientName: string;
  clientImage: string;
  text: string;
  rating: number;
}

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialsSection({
  testimonials = defaultTestimonials,
}: TestimonialsSectionProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const x = useMotionValue(0);
  const containerWidth = useRef(0);

  useEffect(() => {
    if (containerRef.current) {
      containerWidth.current = containerRef.current.scrollWidth;
    }
  }, []);

  useEffect(() => {
    if (isDragging || isPaused) return;

    const duration = 40;
    const controls = animate(x, -containerWidth.current / 2, {
      duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });

    return () => controls.stop();
  }, [isDragging, isPaused, x]);

  return (
    <section ref={ref} className="relative py-[var(--spacing-section)] px-[var(--spacing-container)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tight mb-4">
            CLIENT VOICES
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted text-lg max-w-xl mx-auto">
            What people say about working together
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        ref={containerRef}
        className="flex gap-6 cursor-grab active:cursor-grabbing"
        style={{ x }}
        onPointerDown={() => setIsDragging(true)}
        onPointerUp={() => setIsDragging(false)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {[...testimonials, ...testimonials].map((testimonial, index) => (
          <motion.div
            key={`${testimonial.id}-${index}`}
            className="flex-shrink-0 w-[350px] md:w-[450px]"
          >
            <div className="relative bg-surface-elevated/60 backdrop-blur-xl rounded-2xl p-8 border border-white/5">
              <span
                className="absolute top-4 right-6 text-8xl font-display text-accent/10 select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface">
                  <img
                    src={testimonial.clientImage}
                    alt={testimonial.clientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-text">{testimonial.clientName}</h4>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < testimonial.rating ? "text-accent-tertiary" : "text-text-muted/30"
                        }`}
                      >
                        &#9733;
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-text-muted leading-relaxed relative z-10">
                {testimonial.text}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

const defaultTestimonials: TestimonialItem[] = [
  {
    id: "1",
    clientName: "Sarah Mitchell",
    clientImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    text: "Alex captured our wedding day with such artistry and emotion. Every photo tells a story. We couldn't be happier with the results — they're truly priceless.",
    rating: 5,
  },
  {
    id: "2",
    clientName: "David Chen",
    clientImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    text: "Working with Alex on our brand campaign was transformative. His eye for detail and ability to capture the essence of our products exceeded all expectations.",
    rating: 5,
  },
  {
    id: "3",
    clientName: "Elena Rodriguez",
    clientImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    text: "The portrait session was an incredible experience. Alex has this rare ability to make you feel comfortable while creating absolute magic through the lens.",
    rating: 5,
  },
  {
    id: "4",
    clientName: "Marcus Johnson",
    clientImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    text: "From concept to delivery, Alex's professionalism and creative vision are unmatched. Our corporate headshots have never looked this powerful.",
    rating: 4,
  },
  {
    id: "5",
    clientName: "Anna Kowalski",
    clientImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
    text: "I've worked with many photographers, but Alex brings something special — a unique blend of technical mastery and emotional intelligence that makes every shot count.",
    rating: 5,
  },
];
