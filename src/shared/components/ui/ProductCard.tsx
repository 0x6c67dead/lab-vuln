'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { useState } from 'react';
import { Produto } from '@/shared/types';
import { Badge } from './Badge';

interface ProductCardProps {
  produto: Produto;
  onAddToCart?: (produto: Produto) => void;
  onToggleFavorite?: (produtoId: string) => void;
  isFavorite?: boolean;
}

const formatPrice = (value: number): string =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const discount = (original: number, current: number): number =>
  Math.round((1 - current / original) * 100);

const ProductCard = ({
  produto,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
}: ProductCardProps) => {
  const [hovered, setHovered] = useState(false);
  const [favorited, setFavorited] = useState(isFavorite);
  const hasDiscount = produto.preco_original && produto.preco_original > produto.preco;

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorited((v) => !v);
    onToggleFavorite?.(produto.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(produto);
  };

  return (
    <div
      className="group relative bg-white rounded-[14px] border border-[#E5E7EB] overflow-hidden
        transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-[#D1D5DB]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link href={`/produtos/${produto.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-[#F4F6F8]">
          <Image
            src={produto.imagem}
            alt={produto.nome}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {hasDiscount && (
              <Badge variant="danger" size="sm">
                -{discount(produto.preco_original!, produto.preco)}%
              </Badge>
            )}
            {produto.estoque <= 5 && produto.estoque > 0 && (
              <Badge variant="warning" size="sm">
                Últimas unidades
              </Badge>
            )}
          </div>

          {/* Actions overlay */}
          <div
            className={[
              'absolute top-3 right-3 flex flex-col gap-2 transition-all duration-200',
              hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4',
            ].join(' ')}
          >
            <button
              onClick={handleFavorite}
              aria-label={favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center
                hover:scale-110 transition-transform border border-[#E5E7EB]"
            >
              <Heart
                size={16}
                className={favorited ? 'text-[#EF4444] fill-[#EF4444]' : 'text-[#6B7280]'}
              />
            </button>
            <button
              aria-label="Ver produto"
              className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center
                hover:scale-110 transition-transform z-2 border border-[#E5E7EB]"
            >
              <Eye size={16} className="text-[#6B7280]" />
            </button>
          </div>

          {/* Add to cart bar */}
          <div
            className={[
              'absolute inset-x-0 bottom-0 transition-all duration-200',
              hovered ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-full',
            ].join(' ')}
          >
            <button
              onClick={handleAddToCart}
              className="w-full py-2.5 bg-[#007C91] text-white text-xs font-semibold
                flex items-center justify-center gap-2 hover:bg-[#006b7d] transition-colors"
            >
              <ShoppingCart size={14} />
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-3.5">
        <Link href={`/produtos/${produto.id}`} className="block">
          <p className="text-[10px] font-medium text-[#007C91] uppercase tracking-wider mb-1">
            {produto.categoria_nome}
          </p>
          <h3 className="text-sm font-medium text-[#1F2937] line-clamp-2 leading-snug mb-2 
            group-hover:text-[#007C91] transition-colors">
            {produto.nome}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  className={
                    i < Math.floor(produto.rating)
                      ? 'text-[#F59E0B] fill-[#F59E0B]'
                      : 'text-[#E5E7EB] fill-[#E5E7EB]'
                  }
                />
              ))}
            </div>
            <span className="text-[10px] text-[#9CA3AF]">
              ({produto.total_avaliacoes.toLocaleString()})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-bold text-[#007C91]">
                {formatPrice(produto.preco)}
              </p>
              {hasDiscount && (
                <p className="text-xs text-[#9CA3AF] line-through">
                  {formatPrice(produto.preco_original!)}
                </p>
              )}
            </div>
            <p className="text-[10px] text-[#9CA3AF]">
              por {produto.loja_nome}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export { ProductCard };
