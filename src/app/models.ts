export interface Usuario {
  id: number;
  nome: string;
  usuario: string;
  avatar: string;
  online?: boolean;
}

export interface Evento {
  id: number;
  nome: string;
  categoria: string;
  data: string;
  horario: string;
  local: string;
  imagem: string;
  participantes: Usuario[];
  vagas?: number;
  destaque?: string;
}

export interface ItemChecklist {
  id: number;
  titulo: string;
  responsavel: string;
  concluido: boolean;
}

export interface Musica {
  id: number;
  titulo: string;
  artista: string;
  capa: string;
  votos: number;
  votada?: boolean;
}

export interface Contribuicao {
  nome: string;
  valor: number;
  avatar: string;
}
