'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Briefcase, Calendar } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const experiences = [
  {
    id: 1,
    title: 'Machine Learning Engineer',
    company: 'Tech Inovasi Digital',
    location: 'Jakarta, Indonesia',
    period: '2023 - Sekarang',
    description:
      'Mengembangkan aplikasi web berbasis React dan Laravel untuk klien enterprise. Bertanggung jawab atas arsitektur frontend, integrasi API, dan optimasi performa.',
  },
  {
    id: 2,
    title: 'Machine Learning Engineer',
    company: 'AI Research Lab',
    location: 'Bandung, Indonesia',
    period: '2022 - 2023',
    description:
      'Merancang dan mengimplementasikan model machine learning untuk prediksi dan analisis data. Menggunakan Python, Scikit-learn, dan TensorFlow.',
  },
  {
    id: 3,
    title: 'Software Engineer Intern',
    company: 'Startup Tech Hub',
    location: 'Yogyakarta, Indonesia',
    period: '2021 - 2022',
    description:
      'Bergabung dalam tim pengembangan produk, fokus pada pengembangan fitur dan perbaikan bug. Belajar tentang agile development dan CI/CD.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="glow" className="mb-4">Perjalanan</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Pengalaman <span className="text-gradient">Profesional</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Perjalanan karir saya di dunia teknologi dan pengembangan perangkat lunak.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-accent/50 via-secondary-accent/50 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ScrollReveal
                key={exp.id}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 0.15}
              >
                <div className={`flex flex-col md:flex-row gap-6 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* Timeline dot */}
                  <div className="hidden md:flex items-center justify-center w-1/2 md:w-1/2">
                    <div className="relative w-4 h-4">
                      <div className="absolute inset-0 rounded-full bg-primary-accent animate-pulse" />
                      <div className="absolute inset-0 rounded-full bg-primary-accent/20 blur-md" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-1/2 pl-10 md:pl-0">
                    <Card className="glass border-white/5 hover:border-primary-accent/30 transition-all p-6">
                      <div className="flex items-start gap-3 mb-2">
                        <Briefcase size={18} className="text-primary-accent shrink-0 mt-1" />
                        <div>
                          <h3 className="text-lg font-semibold">{exp.title}</h3>
                          <p className="text-text/60 text-sm">{exp.company}</p>
                          <div className="flex items-center gap-2 text-xs text-text/40 mt-1">
                            <Calendar size={14} />
                            <span>{exp.period}</span>
                            <span className="text-text/20">•</span>
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-text/70 text-sm leading-relaxed mt-3">
                        {exp.description}
                      </p>
                    </Card>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}