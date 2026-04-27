export interface NoteUsuarioInterface {
  id: number;
  title: string;
  content: string;
  activo: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
