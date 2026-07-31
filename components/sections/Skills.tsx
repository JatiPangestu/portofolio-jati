'use client';

import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaGitAlt,
  FaDocker,
  FaLinux,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiTensorflow,
  SiGithub,
} from 'react-icons/si';
import { Code2 } from 'lucide-react'; // ← Import dari lucide-react
import { Card, CardContent } from '@/components/ui/card';
import ScrollReveal from '@/components/shared/ScrollReveal';
import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    name: 'Frontend',
    skills: [
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    name: 'Programming',
    skills: [
      { name: 'Python', icon: FaPython, color: '#3776AB' },
      { name: 'C++', icon: FaPython, color: '#00599C' },
      { name: 'Java', icon: FaJava, color: '#007396' },
    ],
  },
  {
    name: 'Machine Learning',
    skills: [
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
      { name: 'Pandas', icon: SiPandas, color: '#150458' },
      { name: 'NumPy', icon: SiNumpy, color: '#013243' },
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'VS Code', icon: Code2, color: '#007ACC' }, // ← Menggunakan Code2
      { name: 'Docker', icon: FaDocker, color: '#2496ED' },
      { name: 'Linux', icon: FaLinux, color: '#FCC624' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="glow" className="mb-4">Keahlian</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Skills &amp; <span className="text-gradient">Teknologi</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Teknologi dan alat yang saya kuasai untuk membangun solusi digital.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-16">
          {skillCategories.map((category, idx) => (
            <div key={idx}>
              <ScrollReveal>
                <h3 className="text-xl font-semibold mb-6 text-text/80">
                  {category.name}
                </h3>
              </ScrollReveal>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
                {category.skills.map((skill, index) => (
                  <ScrollReveal key={skill.name} delay={index * 0.05}>
                    <motion.div
                      whileHover={{
                        y: -8,
                        scale: 1.05,
                        transition: { type: 'spring', stiffness: 300 },
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="group"
                    >
                      <Card className="glass border-white/5 hover:border-primary-accent/40 transition-all duration-300 h-full hover:shadow-xl hover:shadow-primary-accent/10">
                        <CardContent className="p-4 text-center">
                          <div className="relative inline-block mb-3">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary-accent/20 to-secondary-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <skill.icon
                              className="w-10 h-10 mx-auto transition-all duration-300 group-hover:scale-110"
                              style={{ color: skill.color }}
                            />
                          </div>
                          <p className="text-xs font-medium text-text/70 group-hover:text-white transition-colors">
                            {skill.name}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}