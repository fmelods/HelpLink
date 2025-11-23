import type { DoacaoStatus } from './doacaoCreate';
import { Item } from './item';

export interface Doacao {
  idDoacao: number;
  status: DoacaoStatus;
  dtSolicitacao: string;
  dtConfirmacao?: string | null;

  usuarioId: number;
  usuarioNome: string;

  instituicaoId: number;
  instituicaoNome: string;

  // 🔥 backend envia isso SEMPRE
  itemDescricao?: string | null;

  // 🔥 no backend está vindo SEMPRE null
  itens?: Item[] | null;
}
