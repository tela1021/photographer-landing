"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { siteConfig } from "@/config/site";

interface FooterSectionProps {
  name?: string;
}

export function FooterSection({ name = siteConfig.name }: FooterSectionProps) {
  const scrollProgress = useScrollProgress();
  const [isExpanded, setIsExpanded] = useState(false);

  // Back to top button
  const showBackToTop = scrollProgress > 0.5;

  return (
    <>
      <footer
        className="relative bg-surface border-t border-white/5"
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="max-w-7xl mx-auto px-[var(--spacing-container)] py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Logo / Name */}
            <div>
              <h3 className="text-3xl font-display font-black tracking-tight mb-4">
                {name}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Award-winning photographer capturing the extraordinary
                in every frame. Based in Moscow, available worldwide.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-text mb-4">
                Navigate
              </h4>
              <ul className="space-y-2">
                {["About", "Portfolio", "Services", "Contact"].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-text-muted hover:text-accent transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-text mb-4">
                Follow
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-surface-elevated rounded-full flex items-center justify-center text-text-muted hover:text-accent transition-colors duration-300"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-sm">
              &copy; {new Date().getFullYear()} {name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="/privacy" className="text-text-muted text-sm hover:text-text transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-text-muted text-sm hover:text-text transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-accent text-bg rounded-full flex items-center justify-center shadow-lg hover:bg-accent-secondary transition-colors duration-300"
            aria-label="Back to top"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

const socialLinks = [
  {
    name: "Instagram",
    url: siteConfig.social.instagram,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "Behance",
    url: siteConfig.social.behance,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 7h-7V5h7v2zm1.77 4.6c-.4-1.4-1.9-2.6-3.8-2.6-2.4 0-4.3 1.9-4.3 4.3 0 2.4 1.9 4.3 4.3 4.3 1.9 0 3.4-1.2 3.8-2.6h-2.2c-.3.7-1 1.1-1.7 1.1-1.2 0-2.1-.9-2.1-2.1h6.2c-.1-.8-.2-1.5-.2-2.4zm-4.1 1.1c.1-1 .9-1.7 1.9-1.7 1 0 1.8.7 1.9 1.7h-3.8zM7.2 14c.5.8 1.3 1.3 2.3 1.3 1.2 0 2-.7 2.2-1.7h2.1c-.3 2.1-2 3.5-4.3 3.5-2.6 0-4.6-2-4.6-4.6s2-4.6 4.6-4.6c2.3 0 4 1.4 4.3 3.5H11.7c-.2-1-1-1.7-2.2-1.7-1 0-1.8.5-2.3 1.3-.5.8-.7 1.8-.7 2.8s.2 2 .7 2.7zM1.5 11h7V9.5h-7V11zm0-3h7V6.5h-7V8z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    url: siteConfig.social.telegram,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    name: "500px",
    url: siteConfig.social.fiveHundredPx,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M7.438 8.609a2.67 2.67 0 00-2.58 2.722A2.67 2.67 0 007.44 14.05a2.476 2.476 0 001.875-.825v.653a3.353 3.353 0 01-3.375 3.27 3.353 3.353 0 01-3.375-3.27 3.353 3.353 0 013.375-3.27c.375 0 .738.06 1.08.172l.413-2.17zm10.687.022a2.67 2.67 0 012.58 2.722 2.67 2.67 0 01-2.58 2.722 2.476 2.476 0 01-1.875-.825v.653a3.353 3.353 0 003.375 3.27 3.353 3.353 0 003.375-3.27 3.353 3.353 0 00-3.375-3.27c-.375 0-.738.06-1.08.172l-.42-2.17zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
];
