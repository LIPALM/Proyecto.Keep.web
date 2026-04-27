import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ApiResponseInterface } from "@auth/core/models/api-response.interface";
import { map } from "rxjs";

import { NoteRestoreResponse, NotePermanentDeleteResponse } from "../../note/models/note-response.interface";
import { NoteUsuarioInterface } from "../../note/models/note-usuario.interface";
import { environment } from "src/environments/environments";

@Injectable({
  providedIn: 'root'
})
export class TrashService {
  #http = inject(HttpClient);
  #noteEndpoint = `${environment.apiUser}/api/v1`;

  getTrash$() {
    return this.#http.get<NoteUsuarioInterface[]>
    (`${this.#noteEndpoint}/notecontroller/trash`)
  }

  restoreNote$(id: number) {
    return this.#http.post<NoteRestoreResponse>
    (`${this.#noteEndpoint}/notecontroller/restore/${id}`, {});
  }

  permanentDeleteNote$(id: number) {
    return this.#http.delete<ApiResponseInterface<boolean>>
    (`${this.#noteEndpoint}/notecontroller/permanent/${id}`);
  }

}
