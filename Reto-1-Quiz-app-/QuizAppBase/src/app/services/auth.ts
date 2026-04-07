import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly ADMIN_USER = 'admin';
  private readonly ADMIN_PASS = 'admin123';
  private usuarioActual = '';
  private esAdmin = false;

  login(usuario: string, password?: string): 'admin' | 'usuario' | null {
    const u = usuario.trim();
    if (!u) return null;
    if (u === this.ADMIN_USER && password === this.ADMIN_PASS) {
      this.usuarioActual = u;
      this.esAdmin = true;
      return 'admin';
    }
    if (!password || password.trim() === '') {
      if (u === this.ADMIN_USER) return null;
      this.usuarioActual = u;
      this.esAdmin = false;
      return 'usuario';
    }
    return null;
  }

  getUsuario(): string { return this.usuarioActual; }
  isAdmin(): boolean   { return this.esAdmin; }
  logout(): void       { this.usuarioActual = ''; this.esAdmin = false; }
}
