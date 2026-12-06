// Mini Project - Pertemuan 23-24-25: Menyertakan token JWT pada setiap request
// TODO 3: lengkapi interceptor di bawah ini.

import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return next(req);
  }

  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
