'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Laptop,
  Shirt,
  Dumbbell,
  Sofa,
  Sparkles,
  BookOpen,
  UtensilsCrossed,
  Gamepad2,
} from 'lucide-react';
import { Categoria } from '@/shared/types';

const iconMap: Record<string, React.ReactNode> = {
  Laptop: <Laptop size={28} />,
  Shirt: <Shirt size={28} />,
  Dumbbell: <Dumbbell size={28} />,
  Sofa: <Sofa size={28} />,
  Sparkles: <Sparkles size={28} />,
  BookOpen: <BookOpen size={28} />,
  UtensilsCrossed: <UtensilsCrossed size={28} />,
  Gamepad2: <Gamepad2 size={28} />,
};

interface CategoriesSectionProps {
  categorias: Categoria[];
}

const CategoriesSection = ({ categorias }: CategoriesSectionProps) => (
  <section className="py-16 bg-[#FAFAFA]">
    <div className="container-app">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-semibold text-[#007C91] uppercase tracking-widest mb-2">
            Navegue por
          </p>
          <h2 className="text-3xl font-bold text-[#1F2937]">Categorias</h2>
        </div>
        <Link
          href="/produtos"
          className="text-sm font-medium text-[#007C91] hover:underline hidden md:block"
        >
          Ver todas →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {categorias.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <Link
              href={`/produtos?categoria=${cat.slug}`}
              className="flex flex-col items-center gap-3 p-4 bg-white rounded-[14px]
                border border-[#E5E7EB] hover:border-[#007C91] hover:shadow-md
                transition-all duration-200 group text-center"
            >
              <div
                className="w-14 h-14 rounded-[12px] flex items-center justify-center
                  transition-transform duration-200 group-hover:scale-110"
                style={{ backgroundColor: cat.cor + '20', color: cat.cor }}
              >
                {iconMap[cat.icone] ?? <Laptop size={28} />}
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1F2937] group-hover:text-[#007C91] transition-colors">
                  {cat.nome}
                </p>
                <p className="text-[10px] text-[#9CA3AF] mt-0.5">
                  {cat.total_produtos.toLocaleString()} produtos
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export { CategoriesSection };
