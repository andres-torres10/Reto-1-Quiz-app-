import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({ selector: 'app-resultado', templateUrl: './resultado.page.html', styleUrls: ['./resultado.page.scss'], standalone: false })
export class ResultadoPage implements OnInit {

  puntuacion = 0;
  usuario = '';
  resultados: ('c' | 'w' | 't')[] = [];
  total = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // history.state es la única fuente confiable en ngOnInit (getCurrentNavigation ya es null)
    const s = history.state;
    this.puntuacion = s?.puntuacion ?? 0;
    this.usuario    = s?.usuario    ?? '';
    this.resultados = s?.resultados ?? [];
    this.total      = s?.total      ?? 0;
  }

  get trofeo(): string {
    if (this.puntuacion >= 200) return '🥇';
    if (this.puntuacion >= 100) return '🥈';
    if (this.puntuacion >= 50)  return '🥉';
    return '🎯';
  }

  get correctas(): number { return this.resultados.filter(r => r === 'c').length; }

  verRanking(): void    { this.router.navigate(['/ranking']); }
  jugarOtraVez(): void  { this.router.navigate(['/login']); }
}
