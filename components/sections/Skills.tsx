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
  SiCplusplus, // <--- PERBAIKAN: Gunakan SiCplusplus dari react-icons/si
} from 'react-icons/si';
import { Code2 } from 'lucide-react';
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
      { name: 'C++', icon: SiCplusplus, color: '#00599C' }, // <--- Perbaikan di sini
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
      { name: 'VS Code', icon: Code2, color: '#007ACC' },
      { name: 'Docker', icon: FaDocker, color: '#2496ED' },
      { name: 'Linux', icon: FaLinux, color: '#FCC624' },
    ],
  },
];

// Animasi muncul bersusun
const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background Glow Di Belakang Pohon */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary-accent/10 rounded-full blur-3xl"
          animate={{ y: [0, -30, 0] }}
          transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        <ScrollReveal>
          <div className="text-center mb-8 relative">
            <Badge variant="glow" className="mb-2 text-xs">Skill Tree</Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-1">
              Tech <span className="text-gradient">Repository</span>
            </h2>
            <p className="text-text/50 text-sm max-w-xl mx-auto">
              Struktur pohon keahlian beserta logonya.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid pembungkus pohon (2 kolom di desktop agar memakan lebih sedikit tempat) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="relative pl-4">
              {/* Batang Pohon (Garis Vertikal tebal) */}
              <div className="absolute left-0 top-0 bottom-2 w-1 bg-gradient-to-b from-primary-accent via-white/20 to-transparent rounded-full" />
              
              {/* Judul Kategori (Batang pertama / Akar) */}
              <ScrollReveal>
                <h3 className="text-sm font-bold text-white/90 tracking-wide mb-3 pl-2 relative">
                  {category.name}
                </h3>
              </ScrollReveal>

              <div className="flex flex-col gap-1.5 pl-2">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ delay: index * 0.05 }}
                    className="relative flex items-center group"
                  >
                    {/* Ranting / Cabang (Garis kecil horizontal) */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-px bg-white/10 group-hover:bg-primary-accent/60 transition-colors duration-300" />

                    {/* Daun Pohon (Kapsul Bulat berisi Logo + Nama Skill) */}
                    <div className="flex items-center gap-2.5 ml-5 px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/5 hover:border-primary-accent/30 transition-all duration-300 cursor-default shadow-sm relative overflow-hidden">
                      {/* Cahaya hover yang melintas */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-accent/5 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700" />
                      
                      {/* LOGO */}
                      <skill.icon
                        className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: skill.color }}
                      />
                      {/* NAMA SKILL */}
                      <span className="text-[11px] font-semibold text-text/60 group-hover:text-white transition-colors duration-300 whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}