import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Breadcrumb } from '@/shared/components/ui/Breadcrumb';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { mockProdutos } from '@/shared/lib/mocks';

export default async function ProdutoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const produto = mockProdutos.find((p) => p.id === id) || mockProdutos[0];

  if (!produto) notFound();

  const formatPrice = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <MainLayout>
      <div className="container-app py-8">
        <Breadcrumb
          items={[
            { label: 'Produtos', href: '/produtos' },
            { label: produto.categoria_nome, href: `/produtos?categoria=${produto.categoriaId}` },
            { label: produto.nome },
          ]}
          className="mb-8"
        />

        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-[20px] border border-[#E5E7EB] p-6 sm:p-10">
          {/* Left image */}
          <div className="relative aspect-square rounded-[16px] overflow-hidden bg-[#F4F6F8] border border-[#E5E7EB]">
            <Image
              src={produto.imagem}
              alt={produto.nome}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Right info */}
          <div className="flex flex-col">
            <Badge variant="primary" size="sm" className="w-fit mb-3">
              {produto.categoria_nome}
            </Badge>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mb-3 leading-snug">
              {produto.nome}
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(produto.rating)
                        ? 'text-[#F59E0B] fill-[#F59E0B]'
                        : 'text-[#E5E7EB] fill-[#E5E7EB]'
                    }
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#1F2937]">{produto.rating}</span>
              <span className="text-sm text-[#9CA3AF]">
                ({produto.total_avaliacoes.toLocaleString()} avaliações)
              </span>
            </div>

            <div className="mb-6 p-4 rounded-[12px] bg-[#FAFAFA] border border-[#E5E7EB]">
              <p className="text-3xl font-extrabold text-[#007C91]">
                {formatPrice(produto.preco)}
              </p>
              {produto.preco_original && (
                <p className="text-sm text-[#9CA3AF] line-through mt-0.5">
                  {formatPrice(produto.preco_original)}
                </p>
              )}
              <p className="text-xs text-[#6B7280] mt-1">
                em até 12x de {formatPrice(produto.preco / 12)} sem juros
              </p>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed mb-8">
              {produto.descricao}
            </p>

            <div className="flex gap-3 mb-8">
              <Button size="lg" fullWidth leftIcon={<ShoppingCart size={18} />}>
                Adicionar ao carrinho
              </Button>
              <Button size="lg" variant="outline" aria-label="Favoritar">
                <Heart size={18} />
              </Button>
            </div>

            <div className="border-t border-[#E5E7EB] pt-6 space-y-3">
              {[
                { icon: <Truck size={18} />, title: 'Frete Grátis', desc: 'Para todo o Brasil em compras acima de R$ 199' },
                { icon: <ShieldCheck size={18} />, title: 'Garantia Mercatto', desc: 'Receba o produto esperado ou seu dinheiro de volta' },
                { icon: <RotateCcw size={18} />, title: 'Devolução Grátis', desc: 'Até 30 dias para devolução sem custo' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[8px] bg-[#e6f5f8] flex items-center justify-center text-[#007C91] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1F2937]">{item.title}</p>
                    <p className="text-[11px] text-[#9CA3AF]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
