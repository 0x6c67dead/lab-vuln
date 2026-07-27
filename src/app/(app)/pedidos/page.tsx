import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Package } from 'lucide-react';
import { EmptyState } from '@/shared/components/ui/EmptyState';

export default function PedidosPage() {
  return (
    <MainLayout>
      <div className="container-app py-12">
        <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Meus Pedidos</h1>
        <EmptyState
          icon={<Package size={32} />}
          title="Nenhum pedido realizado"
          description="Seus pedidos aparecerão aqui assim que você concluir uma compra."
        />
      </div>
    </MainLayout>
  );
}
