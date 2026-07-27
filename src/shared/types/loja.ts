export interface Loja {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
  logo: string;
  banner: string;
  avaliacao: number;
  total_vendas: number;
  total_produtos: number;
  verificado: boolean;
  categorias: string[];
  createdAt: string;
}
