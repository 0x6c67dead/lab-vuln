export type StatusPedido =
  | 'pendente'
  | 'confirmado'
  | 'em_preparacao'
  | 'enviado'
  | 'entregue'
  | 'cancelado';

export interface ItemPedido {
  id: string;
  produtoId: string;
  produto_nome: string;
  produto_imagem: string;
  quantidade: number;
  preco_unitario: number;
  subtotal: number;
}

export interface Pedido {
  id: string;
  codigo: string;
  usuarioId: string;
  lojaId: string;
  loja_nome: string;
  itens: ItemPedido[];
  status: StatusPedido;
  total: number;
  subtotal: number;
  frete: number;
  desconto: number;
  endereco_entrega: string;
  metodo_pagamento: string;
  createdAt: string;
  updatedAt: string;
}
