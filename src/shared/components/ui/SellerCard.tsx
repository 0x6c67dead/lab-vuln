import Image from 'next/image';
import Link from 'next/link';
import { Star, ShieldCheck, Package } from 'lucide-react';
import { Badge } from './Badge';
import { Loja } from '@/shared/types';

interface SellerCardProps {
  loja: Loja;
}

const formatNumber = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n.toString();

const SellerCard = ({ loja }: SellerCardProps) => (
  <Link
    href={`/loja/${loja.slug}`}
    className="group block bg-white rounded-[14px] border border-[#E5E7EB] overflow-hidden
      transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-[#D1D5DB]"
  >
    {/* Banner */}
    <div className="relative h-24 overflow-hidden bg-[#e6f5f8]">
      <Image
        src={loja.banner}
        alt={`Banner de ${loja.nome}`}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="300px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
    </div>

    {/* Logo */}
    <div className="relative px-4 pb-4">
      <div className="-mt-6 mb-3 relative w-12 h-12">
        <Image
          src={loja.logo}
          alt={`Logo ${loja.nome}`}
          fill
          className="rounded-[10px] object-cover border-2 border-white shadow-md"
          sizes="48px"
        />
        {loja.verificado && (
          <div className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-[#007C91]
            flex items-center justify-center border border-white">
            <ShieldCheck size={10} className="text-white" />
          </div>
        )}
      </div>

      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-semibold text-[#1F2937] group-hover:text-[#007C91] transition-colors">
              {loja.nome}
            </h3>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Star size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
            <span className="text-xs font-medium text-[#1F2937]">{loja.avaliacao}</span>
          </div>
        </div>
        {loja.verificado && (
          <Badge variant="primary" size="sm">Verificado</Badge>
        )}
      </div>

      <p className="text-xs text-[#6B7280] line-clamp-2 mb-3">{loja.descricao}</p>

      <div className="flex items-center gap-4 pt-3 border-t border-[#E5E7EB]">
        <div className="text-center">
          <p className="text-sm font-bold text-[#1F2937]">{formatNumber(loja.total_vendas)}</p>
          <p className="text-[10px] text-[#9CA3AF]">Vendas</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-[#1F2937]">{loja.total_produtos}</p>
          <p className="text-[10px] text-[#9CA3AF]">Produtos</p>
        </div>
        <div className="ml-auto">
          <span className="text-[11px] font-medium text-[#007C91]">Ver loja →</span>
        </div>
      </div>
    </div>
  </Link>
);

export { SellerCard };
