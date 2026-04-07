import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz';
import { EntradaRanking } from '../../models/pregunta.model';

@Component({ selector: 'app-home', templateUrl: './home.page.html', styleUrls: ['./home.page.scss'], standalone: false })
export class HomePage {

  mostrarRanking = false;
  top10: EntradaRanking[] = [];

  constructor(private router: Router, private quizService: QuizService) {}

  irALogin(): void { this.router.navigate(['/login']); }

  verRanking(): void {
    this.top10 = this.quizService.obtenerTop10();
    this.mostrarRanking = true;
  }

  cerrarRanking(): void { this.mostrarRanking = false; }

  medalla(i: number): string { return (['🥇','🥈','🥉'] as string[])[i] ?? String(i + 1); }
}
