import { MainLayout } from '@/shared/components/layout/MainLayout';
import { CreditCard } from 'lucide-react';
import { EmptyState } from '@/shared/components/ui/EmptyState';

export default function CheckoutPage() {
  return (
    <MainLayout>
      <div className="container-app py-12">
        <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Finalizar Compra</h1>
        <EmptyState
          icon={<CreditCard size={32} />}
          title="Checkout"
          description="Selecione os itens no seu carrinho para prosseguir para o pagamento."
        />
      </div>
    </MainLayout>
  );
}
