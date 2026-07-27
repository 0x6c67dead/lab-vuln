'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Zap, RotateCcw, Headphones, CreditCard, Star } from 'lucide-react';

const benefits = [
  {
    icon: <ShieldCheck size={24} />,
    title: 'Compra 100% Segura',
    desc: 'Todas as transações são protegidas com criptografia de ponta a ponta e monitoramento antifraude.',
    color: 'text-[#22C55E]',
    bg: 'bg-[#dcfce7]',
  },
  {
    icon: <Zap size={24} />,
    title: 'Entrega Expressa',
    desc: 'Parceria com as principais transportadoras para você receber seu pedido no menor tempo possível.',
    color: 'text-[#F59E0B]',
    bg: 'bg-[#fef3c7]',
  },
  {
    icon: <RotateCcw size={24} />,
    title: 'Devolução Grátis',
    desc: 'Não ficou satisfeito? Devolvemos sem custo em até 30 dias corridos após o recebimento.',
    color: 'text-[#007C91]',
    bg: 'bg-[#e6f5f8]',
  },
  {
    icon: <CreditCard size={24} />,
    title: 'Formas de Pagamento',
    desc: 'PIX, cartão de crédito em até 12x sem juros, boleto e muito mais. Você escolhe.',
    color: 'text-[#8B5CF6]',
    bg: 'bg-[#ede9fe]',
  },
  {
    icon: <Headphones size={24} />,
    title: 'Suporte Especializado',
    desc: 'Nossa equipe está disponível 24h por dia, 7 dias por semana para te ajudar.',
    color: 'text-[#EC4899]',
    bg: 'bg-[#fce7f3]',
  },
  {
    icon: <Star size={24} />,
    title: 'Programa de Fidelidade',
    desc: 'Acumule pontos em cada compra e troque por descontos exclusivos na plataforma.',
    color: 'text-[#EF4444]',
    bg: 'bg-[#fee2e2]',
  },
];

const BenefitsSection = () => (
  <section className="py-20 bg-white">
    <div className="container-app">
      <div className="text-center mb-14">
        <p className="text-xs font-semibold text-[#007C91] uppercase tracking-widest mb-3">
          Por que escolher o Mercatto
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937]">
          Tudo pensado para você
        </h2>
        <p className="text-[#6B7280] mt-3 max-w-xl mx-auto">
          Construímos uma plataforma com foco total na experiência do cliente.
          Cada detalhe foi pensado para sua satisfação.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className="p-6 rounded-[16px] border border-[#E5E7EB] hover:shadow-lg
              transition-all duration-200 hover:-translate-y-1 group"
          >
            <div
              className={`w-12 h-12 rounded-[12px] flex items-center justify-center mb-4
                ${b.bg} ${b.color} transition-transform duration-200 group-hover:scale-110`}
            >
              {b.icon}
            </div>
            <h3 className="text-base font-semibold text-[#1F2937] mb-2">{b.title}</h3>
            <p className="text-sm text-[#6B7280] leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export { BenefitsSection };
