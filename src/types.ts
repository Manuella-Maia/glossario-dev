export type Categoria = {
  id: string;
  nome: string;
  icone: string;
  cor: string;
  descricao: string;
  conceitos: string[];
};

export type Termo = {
  id: string;
  termo: string;
  definicao: string;
  resumo?: string;
  tags?: string[];
  analogia?: string;
  exemplo?: string;
  imagem?: string;
};