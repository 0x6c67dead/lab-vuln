import { MainLayout } from '@/shared/components/layout/MainLayout';
import { SellerCard } from '@/shared/components/ui/SellerCard';
import { ProductCard } from '@/shared/components/ui/ProductCard';
import { mockLojas, mockProdutos } from '@/shared/lib/mocks';
import { notFound } from 'next/navigation';

export default async function LojaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loja = mockLojas.find((l) => l.slug === slug) || mockLojas[0];
  const produtosLoja = mockProdutos.filter((p) => p.loja_slug === loja.slug);

  if (!loja) notFound();

  return (
    <MainLayout>
      <div className="container-app py-12">
        <div className="max-w-md mb-10">
          <SellerCard loja={loja} />
        </div>
        <h2 className="text-2xl font-bold text-[#1F2937] mb-6">Produtos da Loja</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {produtosLoja.map((p) => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
