export class NoteModel {
  constructor(
    public id: number | null = null,
    public title: string | null = null,
    public content: string | null = null,
    public activo: boolean = false,
  ) {}
}
