import { MainLayout } from '@/shared/components/layout/MainLayout';

export default async function PerfilDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <MainLayout>
      <div className="container-app py-12">
        <h1 className="text-3xl font-bold text-[#1F2937]">Perfil #{id}</h1>
      </div>
    </MainLayout>
  );
}
