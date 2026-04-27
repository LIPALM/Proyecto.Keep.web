import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "src/environments/environments";
import { NoteModel } from "../models/note.model";
import { ApiResponseInterface } from "@auth/core/models/api-response.interface";
import { NoteUsuarioInterface } from "../models/note-usuario.interface";
import {
  NotePermanentDeleteResponse,
  NoteRestoreResponse,
} from "../models/note-response.interface";

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  #http = inject(HttpClient);
  #noteEndpoint = `${environment.apiUser}/api/v1`;

  saveNote$(data: NoteModel) {
    return this.#http.post<ApiResponseInterface<boolean>>(
      `${this.#noteEndpoint}/notecontroller/save`,
      data
    );
  }

  // getAllNotes$() {
  //   return this.#http
  //     .get<NoteApiResponse[]>(`${this.#noteEndpoint}/notecontroller`)
  //     .pipe(
  //       map((notes) =>
  //         notes.map((note) => ({
  //           id: note.id,
  //           title: note.title,
  //           content: note.content,
  //           activo: note.activo,
  //           createdAt: note.created_at,
  //           updatedAt: note.updated_at,
  //         }))
  //       )
  //     );
  // }

  trashNote$(id: number) {
    return this.#http.delete<ApiResponseInterface<boolean>>
    (`${this.#noteEndpoint}/notecontroller/delete/${id}`);
  }


  getByUsuarioId$(usuarioId: number) {
    return this.#http.get<NoteUsuarioInterface[]>
    (`${this.#noteEndpoint}/notecontroller/getbyusuario/${usuarioId}`);
  }

  // getTrash$() {
  //   return this.#http.get<NoteUsuarioInterface[]>
  //   (`${this.#noteEndpoint}/notecontroller/trash`);
  // }

  // restoreNote$(id: number) {
  //   return this.#http.post<NoteRestoreResponse>
  //   (`${this.#noteEndpoint}/notecontroller/restore/${id}`, {});
  // }

  // permanentDeleteNote$(id: number) {
  //   return this.#http.delete<NotePermanentDeleteResponse>
  //   (`${this.#noteEndpoint}/notecontroller/permanent/${id}`);
  // }

}
