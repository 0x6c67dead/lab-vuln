'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '@/shared/components/ui/ProductCard';
import { Button } from '@/shared/components/ui/Button';
import { Produto } from '@/shared/types';
import { toast } from '@/shared/components/ui/Toast';

interface FeaturedProductsSectionProps {
  produtos: Produto[];
}

const FeaturedProductsSection = ({ produtos }: FeaturedProductsSectionProps) => {
  const handleAddToCart = (produto: Produto) => {
    toast.success('Produto adicionado!', `${produto.nome} foi adicionado ao carrinho.`);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container-app">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold text-[#007C91] uppercase tracking-widest mb-2">
              Selecionados para você
            </p>
            <h2 className="text-3xl font-bold text-[#1F2937]">Produtos em Destaque</h2>
            <p className="text-[#6B7280] mt-1">
              Os mais vendidos e melhores avaliados da plataforma
            </p>
          </div>
          <Link href="/produtos?destaque=true" className="hidden md:block">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight size={15} />}>
              Ver todos
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {produtos.map((produto, i) => (
            <motion.div
              key={produto.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <ProductCard
                produto={produto}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/produtos?destaque=true">
            <Button variant="outline" rightIcon={<ArrowRight size={15} />}>
              Ver todos os produtos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export { FeaturedProductsSection };
