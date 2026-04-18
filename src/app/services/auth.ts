import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'control-gastos.auth';

const DEMO_USER = 'admin';
const DEMO_PASS = '1234';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isLoggedIn = signal<boolean>(this.readInitialState());
  readonly isLoggedIn = this._isLoggedIn.asReadonly();

  login(usuario: string, password: string): boolean {
    const ok = usuario.trim() === DEMO_USER && password === DEMO_PASS;
    if (ok) {
      this._isLoggedIn.set(true);
      this.persist(true);
    }
    return ok;
  }

  logout(): void {
    this._isLoggedIn.set(false);
    this.persist(false);
  }

  private readInitialState(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  private persist(value: boolean): void {
    try {
      if (value) localStorage.setItem(STORAGE_KEY, '1');
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage disabled */
    }
  }
}
