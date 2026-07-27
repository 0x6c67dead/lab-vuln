import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Heart } from 'lucide-react';
import { EmptyState } from '@/shared/components/ui/EmptyState';

export default function FavoritosPage() {
  return (
    <MainLayout>
      <div className="container-app py-12">
        <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Meus Favoritos</h1>
        <EmptyState
          icon={<Heart size={32} />}
          title="Nenhum favorito salvo"
          description="Clique no coração em qualquer produto para salvá-lo aqui."
        />
      </div>
    </MainLayout>
  );
}
