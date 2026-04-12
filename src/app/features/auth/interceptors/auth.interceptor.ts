import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "src/app/core/services/auth.service";

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const token = inject(AuthService).token();

  if (!token) return next(req);

  const reqConToken = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`)
  });

  return next(reqConToken);
}
