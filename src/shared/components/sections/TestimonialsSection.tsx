'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: '1',
    nome: 'Fernanda Costa',
    cargo: 'Designer UX',
    foto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    nota: 5,
    texto: 'O Mercatto mudou completamente como eu faço compras online. A variedade de vendedores e a qualidade dos produtos são incríveis. Entrega sempre no prazo!',
  },
  {
    id: '2',
    nome: 'Bruno Mendes',
    cargo: 'Desenvolvedor',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    nota: 5,
    texto: 'Comprei um notebook e a experiência foi impecável. O processo de pagamento é seguro, a entrega foi rápida e o produto veio perfeito. Recomendo muito.',
  },
  {
    id: '3',
    nome: 'Camila Rocha',
    cargo: 'Empreendedora',
    foto: 'https://images.unsplash.com/photo-1494790108755-2616b332c77d?w=100&h=100&fit=crop&crop=face',
    nota: 5,
    texto: 'Como vendedora, o Mercatto me deu visibilidade que eu nunca teria sozinha. Meu faturamento triplicou nos primeiros 3 meses na plataforma!',
  },
];

const TestimonialsSection = () => (
  <section className="py-20 bg-[#007C91]">
    <div className="container-app">
      <div className="text-center mb-14">
        <p className="text-xs font-semibold text-[#EFD9B4] uppercase tracking-widest mb-3">
          O que dizem nossos usuários
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Avaliações reais de clientes
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-[16px] p-6"
          >
            <Quote size={28} className="text-[#EFD9B4] mb-4 opacity-60" />

            <p className="text-white/90 text-sm leading-relaxed mb-6">{t.texto}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/30">
                  <Image src={t.foto} alt={t.nome} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.nome}</p>
                  <p className="text-xs text-white/60">{t.cargo}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: t.nota }).map((_, j) => (
                  <Star key={j} size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export { TestimonialsSection };
