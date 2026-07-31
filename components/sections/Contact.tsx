'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Github, Linkedin, Instagram, Mail, Send } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submit
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <Badge variant="glow" className="mb-4">Hubungi</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Mari <span className="text-gradient">Berkolaborasi</span>
            </h2>
            <p className="text-text/50 max-w-2xl mx-auto">
              Tertarik untuk bekerja sama? Jangan ragu untuk menghubungi saya.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <ScrollReveal direction="left">
            <Card className="glass border-white/5 p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-text/70">Nama</Label>
                  <Input
                    id="name"
                    placeholder="Nama lengkap"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="glass border-white/10 focus:border-primary-accent/50"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-text/70">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="glass border-white/10 focus:border-primary-accent/50"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-text/70">Pesan</Label>
                  <Textarea
                    id="message"
                    placeholder="Tulis pesan Anda..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="glass border-white/10 focus:border-primary-accent/50 resize-none"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2"
                  disabled={isSubmitting}
                >
                  <Send size={18} />
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </form>
            </Card>
          </ScrollReveal>

          {/* Social & Info */}
          <ScrollReveal direction="right">
            <div className="flex flex-col justify-center gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Terhubung</h3>
                <p className="text-text/60">
                  Temukan saya di platform berikut atau kirim email langsung.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <motion.a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl border border-white/5 hover:border-primary-accent/30 transition-all flex items-center gap-3"
                >
                  <Github size={24} className="text-text/70" />
                  <span className="text-sm font-medium">GitHub</span>
                </motion.a>
                <motion.a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl border border-white/5 hover:border-primary-accent/30 transition-all flex items-center gap-3"
                >
                  <Linkedin size={24} className="text-text/70" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </motion.a>
                <motion.a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl border border-white/5 hover:border-primary-accent/30 transition-all flex items-center gap-3"
                >
                  <Instagram size={24} className="text-text/70" />
                  <span className="text-sm font-medium">Instagram</span>
                </motion.a>
                <motion.a
                  href="mailto:jati@example.com"
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl border border-white/5 hover:border-primary-accent/30 transition-all flex items-center gap-3"
                >
                  <Mail size={24} className="text-text/70" />
                  <span className="text-sm font-medium">Email</span>
                </motion.a>
              </div>

              <div className="glass p-4 rounded-xl border border-white/5">
                <p className="text-sm text-text/50">
                  📍 Jakarta, Indonesia
                </p>
                <p className="text-sm text-text/50 mt-1">
                  📧 jati@example.com
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}