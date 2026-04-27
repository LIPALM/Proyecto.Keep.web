import { NoteUsuarioInterface } from './note-usuario.interface';

export interface NotePermanentDeleteResponse {
  message: string;
}

export interface NoteRestoreResponse {
  message: string;
  id: number;
  data: NoteUsuarioInterface;
}
