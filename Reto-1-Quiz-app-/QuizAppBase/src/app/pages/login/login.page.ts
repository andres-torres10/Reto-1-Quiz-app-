import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { QuizService } from '../../services/quiz';

@Component({ selector: 'app-login', templateUrl: './login.page.html', styleUrls: ['./login.page.scss'], standalone: false })
export class LoginPage {

  modo: 'usuario' | 'admin' = 'usuario';
  usuario = '';
  password = '';
  error = '';
  csvCargado = false;
  csvMensaje = '';

  constructor(private auth: AuthService, private quizService: QuizService, private router: Router) {}

  cambiarModo(m: 'usuario' | 'admin'): void { this.modo = m; this.error = ''; }

  entrar(): void {
    this.error = '';
    if (this.modo === 'usuario') {
      if (!this.usuario.trim()) { this.error = 'Escribe tu nombre'; return; }
      if (!this.quizService.hayPreguntas()) { this.error = 'No hay preguntas. Pide al admin que suba un CSV.'; return; }
      this.auth.login(this.usuario.trim());
      this.router.navigate(['/quiz']);
    } else {
      if (this.auth.login(this.usuario.trim(), this.password) !== 'admin') {
        this.error = 'Usuario o contraseña incorrectos'; return;
      }
      if (!this.quizService.hayPreguntas()) { this.error = 'Sube un CSV con preguntas antes de continuar.'; return; }
      this.router.navigate(['/quiz']);
    }
  }

  onArchivoCSV(event: Event): void {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) return;
    if (!archivo.name.toLowerCase().endsWith('.csv')) {
      this.csvCargado = false; this.csvMensaje = '✗ Solo se aceptan archivos .csv'; return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        this.quizService.parsearCSV(e.target?.result as string);
        const total = this.quizService.totalPreguntas();
        this.csvCargado = total > 0;
        this.csvMensaje = total === 0
          ? '✗ Sin preguntas válidas. Revisa el formato.'
          : total < 10
            ? `⚠ ${total} preguntas (recomendado mínimo 10)`
            : `✓ ${total} preguntas cargadas`;
      } catch { this.csvCargado = false; this.csvMensaje = '✗ Error al leer el archivo'; }
    };
    reader.readAsText(archivo, 'UTF-8');
    input.value = '';
  }

  volver(): void { this.router.navigate(['/home']); }
}
