'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import { Button } from '@/components/ui/button';

const certificates = [
  {
    id: 1,
    title: 'Machine Learning Specialization',
    issuer: 'Stanford University (Coursera)',
    date: '2023',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop',
    link: '#',
  },
  {
    id: 2,
    title: 'Full Stack Web Development',
    issuer: 'Dicoding Indonesia',
    date: '2022',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop',
    link: '#',
  },
  {
    id: 3,
    title: 'Data Science Professional Certificate',
    issuer: 'IBM (Coursera)',
    date: '2023',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    link: '#',
  },
  {
    id: 4,
    title: 'React & Next.js Masterclass',
    issuer: 'Udemy',
    date: '2022',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
    link: '#',
  },
];

export default function Certificates() {
  const [selected, setSelected] = useState<typeof certificates[0] | null>(null);

  return (
    <section id="certificates" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="glow" className="mb-4">Sertifikasi</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Sertifikat <span className="text-gradient">Profesional</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Sertifikasi yang mendukung kompetensi saya di bidang teknologi.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="cursor-pointer"
                onClick={() => setSelected(cert)}
              >
                <Card className="glass border-white/5 hover:border-primary-accent/30 transition-all overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm line-clamp-1">{cert.title}</h3>
                    <p className="text-text/50 text-xs mt-1">{cert.issuer}</p>
                    <p className="text-text/30 text-xs mt-1">{cert.date}</p>
                  </div>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-3xl w-full glass rounded-2xl border border-white/10 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold">{selected.title}</h3>
                <p className="text-text/60">{selected.issuer}</p>
                <p className="text-text/40 text-sm">{selected.date}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 gap-2 border-white/10 hover:border-primary-accent/50"
                  asChild
                >
                  <a href={selected.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} />
                    Lihat Sertifikat
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}