import { MainLayout } from '@/shared/components/layout/MainLayout';
import { ShoppingBag } from 'lucide-react';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Button } from '@/shared/components/ui/Button';
import Link from 'next/link';

export default function CarrinhoPage() {
  return (
    <MainLayout>
      <div className="container-app py-12">
        <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Meu Carrinho</h1>
        <EmptyState
          icon={<ShoppingBag size={32} />}
          title="Seu carrinho está vazio"
          description="Navegue pelas ofertas e adicione produtos ao seu carrinho."
          action={
            <Link href="/produtos">
              <Button>Explorar produtos</Button>
            </Link>
          }
        />
      </div>
    </MainLayout>
  );
}
