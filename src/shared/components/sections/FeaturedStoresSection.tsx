'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SellerCard } from '@/shared/components/ui/SellerCard';
import { Button } from '@/shared/components/ui/Button';
import { Loja } from '@/shared/types';

interface FeaturedStoresSectionProps {
  lojas: Loja[];
}

const FeaturedStoresSection = ({ lojas }: FeaturedStoresSectionProps) => (
  <section className="py-16 bg-[#FAFAFA]">
    <div className="container-app">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-semibold text-[#007C91] uppercase tracking-widest mb-2">
            Parceiros verificados
          </p>
          <h2 className="text-3xl font-bold text-[#1F2937]">Lojas em Destaque</h2>
          <p className="text-[#6B7280] mt-1">
            Vendedores verificados e com as melhores avaliações
          </p>
        </div>
        <Link href="/lojas" className="hidden md:block">
          <Button variant="outline" size="sm" rightIcon={<ArrowRight size={15} />}>
            Ver todas as lojas
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {lojas.map((loja, i) => (
          <motion.div
            key={loja.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <SellerCard loja={loja} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export { FeaturedStoresSection };
