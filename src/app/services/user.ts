import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Transaccion } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransaccionService {

  private apiUrl = `${environment.apiUrl}/transacciones`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(this.apiUrl).pipe(
      catchError((err) => this.handleError(err))
    );
  }

  getById(id: number): Observable<Transaccion> {
    return this.http.get<Transaccion>(`${this.apiUrl}/${id}`).pipe(
      catchError((err) => this.handleError(err))
    );
  }

  create(transaccion: Omit<Transaccion, 'id'>): Observable<Transaccion> {
    return this.http.post<Transaccion>(this.apiUrl, transaccion).pipe(
      catchError((err) => this.handleError(err))
    );
  }

  update(id: number, data: Omit<Transaccion, 'id'>): Observable<Transaccion> {
    return this.http.put<Transaccion>(`${this.apiUrl}/${id}`, data).pipe(
      catchError((err) => this.handleError(err))
    );
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete<unknown>(`${this.apiUrl}/${id}`).pipe(
      tap(res => console.log('[DELETE] respuesta backend:', res)),
      catchError((err) => this.handleError(err))
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let mensaje = 'Ocurrió un error inesperado.';

    if (error.status === 0) {
      // Error de red / backend caído
      mensaje = 'No se puede conectar al servidor. Verificá que el backend esté activo.';
    } else if (error.status === 404) {
      mensaje = 'Transacción no encontrada.';
    } else if (error.status === 400) {
      mensaje = 'Datos inválidos. Revisá el formulario.';
    } else if (error.status >= 500) {
      mensaje = 'Error interno del servidor.';
    }

    console.error(`[TransaccionService] HTTP ${error.status}:`, error.message);
    return throwError(() => new Error(mensaje));
  }
}
