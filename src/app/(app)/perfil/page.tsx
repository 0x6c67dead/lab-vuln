import { MainLayout } from '@/shared/components/layout/MainLayout';
import { User } from 'lucide-react';
import { mockUsuarioLogado } from '@/shared/lib/mocks';
import { Avatar } from '@/shared/components/ui/Avatar';

export default function PerfilPage() {
  const user = mockUsuarioLogado;
  return (
    <MainLayout>
      <div className="container-app py-12 max-w-3xl">
        <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Meu Perfil</h1>
        <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-6 flex items-center gap-6">
          <Avatar src={user.foto_perfil} name={user.nome} size="xl" />
          <div>
            <h2 className="text-xl font-bold text-[#1F2937]">{user.nome}</h2>
            <p className="text-sm text-[#6B7280]">{user.email}</p>
            <p className="text-xs text-[#007C91] capitalize mt-1 font-medium">{user.tipo}</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
