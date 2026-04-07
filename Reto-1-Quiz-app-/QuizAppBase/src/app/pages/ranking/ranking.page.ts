import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz';
import { EntradaRanking } from '../../models/pregunta.model';

@Component({ selector: 'app-ranking', templateUrl: './ranking.page.html', styleUrls: ['./ranking.page.scss'], standalone: false })
export class RankingPage implements OnInit {

  top10: EntradaRanking[] = [];

  constructor(private quizService: QuizService, private router: Router) {}

  ngOnInit(): void { this.cargar(); }

  // Se refresca cada vez que se entra a la pantalla
  ionViewWillEnter(): void { this.cargar(); }

  cargar(): void { this.top10 = this.quizService.obtenerTop10(); }

  medalla(i: number): string { return (['🥇','🥈','🥉'] as string[])[i] ?? String(i + 1); }

  irInicio(): void { this.router.navigate(['/home']); }
}
