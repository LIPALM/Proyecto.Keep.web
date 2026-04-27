import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "src/environments/environments";
import { NoteModel } from "../models/note.model";
import { NoteInterface } from "../models/note.interface";
import { ApiResponseInterface } from "@auth/core/models/api-response.interface";
import { map } from "rxjs";

interface NoteApiResponse {
  id: number;
  title: string;
  content: string;
  activo: boolean;
  created_at: string;
  updated_at: string;
}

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

  getAllNotes$() {
    return this.#http
      .get<NoteApiResponse[]>(`${this.#noteEndpoint}/notecontroller`)
      .pipe(
        map((notes) =>
          notes.map((note) => ({
            id: note.id,
            title: note.title,
            content: note.content,
            activo: note.activo,
            createdAt: note.created_at,
            updatedAt: note.updated_at,
          }))
        )
      );
  }

  deleteNote$(id: number) {
    return this.#http.delete<ApiResponseInterface<boolean>>
    (`${this.#noteEndpoint}/notecontroller/delete/${id}`);
  }

}
