'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const certificates = [
  {
    id: 1,
    title: 'Full Stack Web Developer',
    issuer: 'Dicoding Indonesia',
    date: 'Desember 2023',
    description: 'Membangun aplikasi web modern dari frontend hingga backend menggunakan Next.js dan Laravel.',
    // --- GANTI PATH DI BAWAH INI DENGAN GAMBAR ASLI KAMU ---
    image: '/images/certificates/fullstack-web-dev.jpg',
    link: 'https://www.dicoding.com/certificates/...',
  },
  {
    id: 2,
    title: 'Machine Learning Engineer',
    issuer: 'Coursera (DeepLearning.AI)',
    date: 'Maret 2024',
    description: 'Belajar arsitektur CNN, TensorFlow, dan pembuatan model AI untuk klasifikasi gambar.',
    // --- GANTI PATH DI BAWAH INI DENGAN GAMBAR ASLI KAMU ---
    image: '/images/certificates/machine-learning.jpg',
    link: 'https://www.coursera.org/verify/...',
  },
  {
    id: 3,
    title: 'Python for Data Science & AI',
    issuer: 'IBM Skills Network',
    date: 'Januari 2024',
    description: 'Menguasai Pandas, NumPy, Scikit-learn, dan visualisasi data untuk kebutuhan analitik.',
    // --- GANTI PATH DI BAWAH INI DENGAN GAMBAR ASLI KAMU ---
    image: '/images/certificates/python-ai.jpg',
    link: 'https://www.ibm.com/certificates/...',
  },
  {
    id: 4,
    title: 'Laravel Web Development',
    issuer: 'BuildWithAngga',
    date: 'November 2023',
    description: 'Pengembangan backend robust menggunakan Laravel, Eloquent ORM, dan manajemen database MySQL.',
    // --- GANTI PATH DI BAWAH INI DENGAN GAMBAR ASLI KAMU ---
    image: '/images/certificates/laravel-dev.jpg',
    link: 'https://buildwithangga.com/...',
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="glow" className="mb-4">Prestasi</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Certificates <span className="text-gradient">&amp; Credentials</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Sertifikasi dan pencapaian yang mendukung perjalanan karir saya.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="h-full group"
              >
                <Card className="glass border-white/5 hover:border-primary-accent/30 transition-all duration-300 overflow-hidden h-full flex flex-col hover:shadow-2xl hover:shadow-primary-accent/10">
                  <div className="relative h-48 bg-black/40 overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  
                  <CardContent className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-lg font-semibold line-clamp-1">
                        {cert.title}
                      </h3>
                    </div>
                    <p className="text-xs text-primary-accent font-medium mb-1 uppercase tracking-wider">
                      {cert.issuer}
                    </p>
                    <p className="text-[10px] text-text/40 mb-2">
                      {cert.date}
                    </p>
                    <p className="text-text/60 text-sm mb-4 flex-1 line-clamp-3">
                      {cert.description}
                    </p>
                    
                    <div className="flex gap-3 mt-auto">
                      <Button
                        size="sm"
                        className="gap-2 bg-white text-black hover:bg-gray-100 w-full"
                        asChild
                      >
                        <Link href={cert.link} target="_blank">
                          <ExternalLink size={16} />
                          Lihat Sertifikat
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}