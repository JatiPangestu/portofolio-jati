'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Award, Clock, Cpu } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const stats = [
  { icon: Code, label: 'Projects', value: '15+' },
  { icon: Award, label: 'Certificates', value: '8' },
  { icon: Clock, label: 'Years Learning', value: '4+' },
  { icon: Cpu, label: 'Technologies', value: '12+' },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Tentang <span className="text-gradient">Saya</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Mengenal lebih dekat perjalanan dan passion saya dalam dunia teknologi.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <ScrollReveal direction="left">
            <div className="relative flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                {/* Glow background */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-accent to-secondary-accent blur-2xl opacity-20 animate-pulse" />
                
                {/* Foto profil */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                  <Image
                    src="/profil-portofolio.jpeg"
                    alt="Nama Anda"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                
                {/* Ikon di pojok */}
                <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full glass border border-white/10 flex items-center justify-center">
                  <span className="text-2xl">👨‍💻</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <div>
            <ScrollReveal direction="right">
              <h3 className="text-2xl font-semibold mb-4">
                Full Stack Developer &amp; AI Enthusiast
              </h3>
              <p className="text-text/70 leading-relaxed mb-6">
                Saya adalah seorang pengembang perangkat lunak dengan minat besar
                dalam pengembangan web modern dan kecerdasan buatan. Dengan
                pengalaman dalam membangun aplikasi skala enterprise serta
                eksperimen di bidang machine learning, saya selalu berusaha
                menciptakan solusi yang inovatif dan berdampak.
              </p>
              <p className="text-text/70 leading-relaxed mb-8">
                Berbekal latar belakang di bidang teknik informatika dan
                pengalaman kerja di berbagai proyek, saya percaya bahwa teknologi
                adalah alat untuk menciptakan perubahan positif.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <Card
                    key={index}
                    className="glass border-white/5 hover:border-primary-accent/30 transition-all"
                  >
                    <CardContent className="p-4 text-center">
                      <stat.icon className="w-6 h-6 text-primary-accent mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gradient">
                        {stat.value}
                      </div>
                      <div className="text-xs text-text/50 uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}