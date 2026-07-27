export interface Produto {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
  descricao_curta: string;
  imagem: string;
  imagens: string[];
  preco: number;
  preco_original?: number;
  rating: number;
  total_avaliacoes: number;
  estoque: number;
  vendedorId: string;
  loja_nome: string;
  loja_slug: string;
  categoriaId: string;
  categoria_nome: string;
  tags: string[];
  destaque: boolean;
  ativo: boolean;
  createdAt: string;
}

export interface ItemCarrinho {
  produtoId: string;
  produto: Produto;
  quantidade: number;
}

export interface Avaliacao {
  id: string;
  usuarioId: string;
  usuario_nome: string;
  usuario_foto: string;
  produtoId: string;
  nota: number;
  comentario: string;
  createdAt: string;
}
