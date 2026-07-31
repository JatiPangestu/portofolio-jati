'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, ExternalLink, Mail } from 'lucide-react';
import TypingEffect from '@/components/shared/TypingEffect';

const roles = ['Full Stack Developer', 'Machine Learning Engineer', 'AI Enthusiast'];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      containerRef.current.style.transform = `perspective(1000px) rotateY(${x * 2}deg) rotateX(${-y * 2}deg)`;
    };

    const handleMouseLeave = () => {
      if (!containerRef.current) return;
      containerRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    };

    const el = containerRef.current;
    if (el) {
      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (el) {
        el.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-accent/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-accent/20 rounded-full blur-3xl animate-float animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-accent/5 rounded-full blur-3xl" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>

      <div
        ref={containerRef}
        className="container mx-auto px-4 md:px-6 text-center transition-transform duration-200 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Glow cursor effect */}
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-accent/30 to-secondary-accent/30 blur-2xl -z-10 scale-150" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
              JATI PANGESTU
            </h1>
          </div>

          <div className="text-xl md:text-2xl lg:text-3xl text-text/80 mb-6 h-12">
            <TypingEffect words={roles} />
          </div>

          <p className="text-text/50 max-w-2xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
            Membangun solusi digital yang inovatif dengan menggabungkan keahlian
            dalam pengembangan web full-stack, kecerdasan buatan, dan optimasi sistem.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" variant="outline" className="gap-2 border-white/20 hover:border-primary-accent/50">
  <Download size={18} />
  Download CV
</Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-white/20 hover:border-primary-accent/50"
            >
              <ExternalLink size={18} />
              Lihat Project
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="gap-2 hover:bg-primary-accent/10"
            >
              <Mail size={18} />
              Hubungi Saya
            </Button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-text/30 uppercase tracking-widest">
              Scroll
            </span>
            <div className="w-5 h-8 rounded-full border-2 border-text/20 flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-primary-accent"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}