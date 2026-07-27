import { Usuario } from '@/shared/types';

export const mockUsuarios: Usuario[] = [
  {
    id: 'user-01',
    nome: 'Ana',
    sobrenome: 'Ferreira',
    email: 'ana.ferreira@email.com',
    tipo: 'customer',
    foto_perfil: 'https://images.unsplash.com/photo-1494790108755-2616b332c77d?w=100&h=100&fit=crop&crop=face',
    telefone: '(11) 98765-4321',
    createdAt: '2023-01-10T10:00:00Z',
    enderecos: [
      {
        id: 'addr-01',
        apelido: 'Casa',
        cep: '01310-200',
        logradouro: 'Rua das Flores',
        numero: '123',
        complemento: 'Apto 45',
        bairro: 'Centro',
        cidade: 'São Paulo',
        estado: 'SP',
        padrao: true,
      },
    ],
  },
  {
    id: 'seller-01',
    nome: 'Rafael',
    sobrenome: 'Santos',
    email: 'rafael@techmasters.com',
    tipo: 'seller',
    foto_perfil: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    telefone: '(11) 3456-7890',
    createdAt: '2022-03-15T10:00:00Z',
  },
  {
    id: 'admin-01',
    nome: 'Carla',
    sobrenome: 'Oliveira',
    email: 'carla@mercatto.com.br',
    tipo: 'admin',
    foto_perfil: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
    createdAt: '2021-11-01T10:00:00Z',
  },
];

export const mockUsuarioLogado = mockUsuarios[0];
