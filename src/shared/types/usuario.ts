export type UserRole = 'customer' | 'seller' | 'admin';

export interface Endereco {
  id: string;
  apelido: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
  padrao: boolean;
}

export interface Usuario {
  id: string;
  nome: string;
  sobrenome: string;
  email: string;
  tipo: UserRole;
  foto_perfil: string;
  telefone?: string;
  createdAt: string;
  enderecos?: Endereco[];
}

export interface PerfilVendedor {
  id: string;
  usuarioId: string;
  nome_loja: string;
  slug: string;
  descricao: string;
  logo: string;
  banner: string;
  avaliacao: number;
  total_vendas: number;
  total_produtos: number;
  verificado: boolean;
  createdAt: string;
}
