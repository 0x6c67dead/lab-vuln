'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { Banner } from '@/shared/types';

interface HeroSectionProps {
  banner: Banner;
}

const HeroSection = ({ banner }: HeroSectionProps) => (
  <section className="relative overflow-hidden bg-gradient-to-br from-[#007C91] via-[#006b7d] to-[#004f5c]">
    {/* Background pattern */}
    <div className="absolute inset-0 opacity-10">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 80%, #EFD9B4 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 50%)',
        }}
      />
    </div>

    <div className="container-app relative z-10">
      <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[580px] py-16">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-start gap-6"
        >
          <Badge variant="secondary" size="lg" dot>
            Novos produtos toda semana
          </Badge>

          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
              Tudo que você
              <br />
              <span className="text-[#EFD9B4]">precisa</span>, em um só
              <br />
              lugar.
            </h1>
            <p className="text-lg text-white/75 leading-relaxed max-w-md">
              Descubra milhares de produtos de vendedores confiáveis. 
              Compre com segurança, preços justos e entrega rápida.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/produtos">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight size={18} />}>
                Explorar produtos
              </Button>
            </Link>
            <Link href="/seja-vendedor">
              <Button
                size="lg"
                variant="outline"
                className="!bg-white/10 !border-white/30 !text-white hover:!bg-white/20"
              >
                Seja vendedor
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-6 pt-2">
            {[
              { icon: <ShieldCheck size={16} />, text: 'Compra garantida' },
              { icon: <Zap size={16} />, text: 'Entrega expressa' },
              { icon: <Star size={16} />, text: '+50k avaliações' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-white/70 text-sm">
                <span className="text-[#EFD9B4]">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="relative hidden lg:block"
        >
          <div className="relative h-[460px] rounded-[24px] overflow-hidden shadow-2xl">
            <Image
              src={banner.imagem}
              alt={banner.titulo}
              fill
              className="object-cover"
              priority
              sizes="600px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Floating cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute -bottom-4 -left-6 bg-white rounded-[14px] shadow-xl px-4 py-3
              flex items-center gap-3 border border-[#E5E7EB]"
          >
            <div className="w-10 h-10 rounded-[10px] bg-[#dcfce7] flex items-center justify-center">
              <ShieldCheck size={20} className="text-[#22C55E]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#1F2937]">+15.000 vendas</p>
              <p className="text-[10px] text-[#9CA3AF]">neste mês</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-2 -right-4 bg-white rounded-[14px] shadow-xl px-4 py-3
              flex items-center gap-2 border border-[#E5E7EB]"
          >
            <div className="flex -space-x-2">
              {['bg-[#007C91]', 'bg-[#8B5CF6]', 'bg-[#EC4899]'].map((c, i) => (
                <div key={i} className={`w-7 h-7 rounded-full border-2 border-white ${c}`} />
              ))}
            </div>
            <div>
              <p className="text-xs font-bold text-[#1F2937]">4.9 ★</p>
              <p className="text-[10px] text-[#9CA3AF]">50k+ clientes</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>

    {/* Bottom wave */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none" height="60">
        <path d="M0,60 L0,30 Q360,0 720,30 Q1080,60 1440,30 L1440,60 Z" fill="#FAFAFA" />
      </svg>
    </div>
  </section>
);

export { HeroSection };
