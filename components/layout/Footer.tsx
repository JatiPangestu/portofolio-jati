'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-secondary/30 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-text/50">
              &copy; {new Date().getFullYear()} Jati Pangestu. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-2 rounded-full glass hover:border-primary-accent/50 transition-all"
              aria-label="GitHub"
            >
              <Github size={18} className="text-text/70" />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-2 rounded-full glass hover:border-primary-accent/50 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} className="text-text/70" />
            </motion.a>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-2 rounded-full glass hover:border-primary-accent/50 transition-all"
              aria-label="Instagram"
            >
              <Instagram size={18} className="text-text/70" />
            </motion.a>
            <motion.a
              href="mailto:jati@example.com"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-2 rounded-full glass hover:border-primary-accent/50 transition-all"
              aria-label="Email"
            >
              <Mail size={18} className="text-text/70" />
            </motion.a>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            className="rounded-full border-white/10 hover:border-primary-accent/50 hover:bg-primary-accent/10"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </Button>
        </div>
      </div>
    </footer>
  );
}