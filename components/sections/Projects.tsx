'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const projects = [
  {
    id: 1,
    title: 'Stock Return Prediction',
    description:
      'Prediksi return saham menggunakan Random Forest dengan optimasi portofolio Mean-Variance.',
    tech: ['Python', 'Random Forest', 'Scikit-learn', 'Pandas'],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    id: 2,
    title: 'Portfolio Optimization',
    description:
      'Optimasi portofolio investasi menggunakan Efficient Frontier dan Monte Carlo Simulation.',
    tech: ['Python', 'NumPy', 'Matplotlib', 'SciPy'],
    image: 'https://images.unsplash.com/photo-1642543348745-8489e27e5c5f?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    id: 3,
    title: 'Personal Portfolio Website',
    description:
      'Website portofolio modern dengan Next.js, Tailwind CSS, Framer Motion, dan shadcn/ui.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://jatipangestu.dev',
  },
  {
    id: 4,
    title: 'E-Commerce Laravel',
    description:
      'Platform e-commerce lengkap dengan manajemen produk, keranjang belanja, dan pembayaran.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    id: 5,
    title: 'Dashboard Analytics',
    description:
      'Dashboard interaktif untuk visualisasi data bisnis dengan grafik dan filter real-time.',
    tech: ['React', 'Chart.js', 'Next.js', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    id: 6,
    title: 'REST API Project',
    description:
      'RESTful API dengan autentikasi JWT, dokumentasi Swagger, dan testing terintegrasi.',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop',
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="glow" className="mb-4">Portofolio</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Beberapa proyek unggulan yang telah saya kerjakan.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="h-full"
              >
                <Card className="glass border-white/5 hover:border-primary-accent/30 transition-all duration-300 overflow-hidden h-full flex flex-col hover:shadow-2xl hover:shadow-primary-accent/10">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <CardContent className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-text/60 text-sm mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 border-white/10 hover:border-primary-accent/50"
                        asChild
                      >
                        <Link href={project.github} target="_blank">
                          <Github size={16} />
                          Code
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        className="gap-2"
                        asChild
                      >
                        <Link href={project.demo} target="_blank">
                          <ExternalLink size={16} />
                          Demo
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