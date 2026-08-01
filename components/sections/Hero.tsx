'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, ExternalLink, Mail } from 'lucide-react';
import TypingEffect from '@/components/shared/TypingEffect';

const roles = [ 'Machine Learning Engineer', 'AI Enthusiast'];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;

      setRotateX(deltaY * 15);
      setRotateY(deltaX * 15);

      containerRef.current.style.transform =
        `perspective(1200px) rotateY(${deltaX * 6}deg) rotateX(${-deltaY * 6}deg)`;
    };

    const handleMouseLeave = () => {
      if (!containerRef.current) return;
      containerRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
      setRotateX(0);
      setRotateY(0);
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

  // Bagian return di bawah ini sudah dipastikan tidak ada komentar JSX bermasalah sebelumnya
  return (
    <section
      id="home"
      className="relative min-h-screen flex justify-center overflow-hidden pt-16 md:pt-24 pb-24"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-accent/15 rounded-full blur-3xl"
          animate={{ x: rotateY * 2, y: rotateX * 2 }}
          transition={{ type: 'spring', damping: 30, stiffness: 100 }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary-accent/15 rounded-full blur-3xl"
          animate={{ x: -rotateY * 2, y: -rotateX * 2 }}
          transition={{ type: 'spring', damping: 30, stiffness: 100 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/60 to-background" />
      </div>

      <div
        ref={containerRef}
        className="container mx-auto px-6 md:px-12 lg:px-20 transition-transform duration-200 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10 lg:gap-16 max-w-7xl mx-auto">
          
          {/* ===== KIRI: TEKS ===== */}
          <motion.div
            className="flex-1 text-center md:text-left max-w-2xl mt-4 md:mt-0"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Subtitle */}
            <motion.p
              className="text-sm md:text-base text-primary-accent font-medium tracking-widest uppercase mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ transform: 'translateZ(10px)' }}
            >
               Hello, I'm
            </motion.p>

            <motion.h1
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-3 text-white leading-[1.1]"
              style={{
                textShadow: '0 4px 20px rgba(0,0,0,0.3), 0 8px 40px rgba(0,0,0,0.2)',
                transform: 'translateZ(20px)',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              JATI <br className="hidden sm:block" />
              <span className="text-gradient">PANGESTU</span>
            </motion.h1>

            <motion.div
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-text/80 mb-3 h-8 sm:h-9"
              style={{ transform: 'translateZ(10px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <TypingEffect words={roles} />
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 mb-6 md:mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              style={{ transform: 'translateZ(5px)' }}
            >
              <div className="text-center md:text-left">
                <p className="text-xl sm:text-2xl font-bold text-white">15+</p>
                <p className="text-[10px] sm:text-xs text-text/40 uppercase tracking-wider">Projects</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xl sm:text-2xl font-bold text-white">8</p>
                <p className="text-[10px] sm:text-xs text-text/40 uppercase tracking-wider">Certificates</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xl sm:text-2xl font-bold text-white">4+</p>
                <p className="text-[10px] sm:text-xs text-text/40 uppercase tracking-wider">Years Learning</p>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3"
              style={{ transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <motion.div
                style={{ transform: 'translateZ(25px)' }}
                whileHover={{ scale: 1.05, translateZ: 40 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Button
                  size="default"
                  className="gap-2 bg-white text-black hover:bg-gray-100 shadow-lg shadow-white/20 text-sm sm:text-base"
                >
                  <Download size={16} className="text-black" />
                  Download CV
                </Button>
              </motion.div>

              <motion.div
                style={{ transform: 'translateZ(15px)' }}
                whileHover={{ scale: 1.05, translateZ: 30 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Button
                  size="default"
                  variant="outline"
                  className="gap-2 border-white/20 hover:border-primary-accent/50 text-white text-sm sm:text-base"
                >
                  <ExternalLink size={16} />
                  My Works
                </Button>
              </motion.div>

              <motion.div
                style={{ transform: 'translateZ(5px)' }}
                whileHover={{ scale: 1.05, translateZ: 20 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Button
                  size="default"
                  variant="ghost"
                  className="gap-2 hover:bg-primary-accent/10 text-white text-sm sm:text-base"
                >
                  <Mail size={16} />
                  Contact
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ===== KANAN: FOTO ===== */}
          <motion.div
            className="flex-shrink-0 mt-2 md:mt-0"
            initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              className="relative w-36 sm:w-48 md:w-72 lg:w-80 h-auto aspect-[3/4] mx-auto md:mx-0"
              animate={{
                rotateX: rotateX * 0.3,
                rotateY: rotateY * 0.3,
                y: [0, -4, 0],
              }}
              transition={{
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                rotateX: { type: 'spring', damping: 30, stiffness: 150 },
                rotateY: { type: 'spring', damping: 30, stiffness: 150 },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative w-full h-full bg-transparent">
                <Image
                  src="/profil-portofolio-r.png"
                  alt="Jati Pangestu"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          style={{ transform: 'translateZ(0px)' }}
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-[10px] sm:text-xs text-text/30 uppercase tracking-widest block text-center mb-2">
              Scroll
            </span>
            <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-text/20 flex items-start justify-center p-1 mx-auto">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-primary-accent shadow-lg shadow-primary-accent/50"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}