export type DoacaoStatus = 'ABERTA' | 'CONCLUIDA' | 'CANCELADA';

export interface CriarDoacao {
  idInstituicao: number;
  idItens: number[];
  itemDescricao: string;
  status: DoacaoStatus;
}
