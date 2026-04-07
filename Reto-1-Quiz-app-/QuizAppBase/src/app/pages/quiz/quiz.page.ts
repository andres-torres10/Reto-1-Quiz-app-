import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz';
import { AuthService } from '../../services/auth';
import { PreguntaConOpciones } from '../../models/pregunta.model';

@Component({ selector: 'app-quiz', templateUrl: './quiz.page.html', styleUrls: ['./quiz.page.scss'], standalone: false })
export class QuizPage implements OnInit, OnDestroy {

  preguntas: PreguntaConOpciones[] = [];
  indice = 0;
  puntuacion = 0;
  segundos = 30;
  respondido = false;
  resultados: ('c' | 'w' | 't')[] = [];
  opcionSeleccionada: string | null = null;
  feedback: { tipo: 'correcto' | 'incorrecto' | 'tiempo'; correcta: string; pts: number } | null = null;

  private intervalo: any;

  constructor(private quizService: QuizService, private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    const cantidad = Math.min(10, this.quizService.totalPreguntas());
    this.preguntas = this.quizService.obtenerPreguntasAleatorias(cantidad);
    if (!this.preguntas.length) { this.router.navigate(['/home']); return; }
    this.iniciarTemporizador();
  }

  ngOnDestroy(): void { clearInterval(this.intervalo); }

  get preguntaActual(): PreguntaConOpciones { return this.preguntas[this.indice]; }

  get porcentajeTiempo(): number { return (this.segundos / 30) * 100; }

  get colorTiempo(): string {
    if (this.segundos <= 10) return '#ff3d6b';
    if (this.segundos <= 20) return '#ffb400';
    return '#c8ff00';
  }

  iniciarTemporizador(): void {
    clearInterval(this.intervalo);
    this.segundos = 30;
    this.intervalo = setInterval(() => {
      this.segundos--;
      if (this.segundos <= 0) { clearInterval(this.intervalo); if (!this.respondido) this.tiempoAgotado(); }
    }, 1000);
  }

  responder(opcion: string): void {
    if (this.respondido) return;
    this.respondido = true;
    this.opcionSeleccionada = opcion;
    clearInterval(this.intervalo);
    const esCorrecta = opcion === this.preguntaActual.correcta;
    const pts = esCorrecta ? this.segundos : 0;
    this.puntuacion += pts;
    this.resultados.push(esCorrecta ? 'c' : 'w');
    this.feedback = { tipo: esCorrecta ? 'correcto' : 'incorrecto', correcta: this.preguntaActual.correcta, pts };
    setTimeout(() => this.siguiente(), 2000);
  }

  tiempoAgotado(): void {
    this.respondido = true;
    this.resultados.push('t');
    this.feedback = { tipo: 'tiempo', correcta: this.preguntaActual.correcta, pts: 0 };
    setTimeout(() => this.siguiente(), 2000);
  }

  siguiente(): void {
    if (this.indice + 1 >= this.preguntas.length) { this.finalizar(); return; }
    this.indice++;
    this.respondido = false;
    this.opcionSeleccionada = null;
    this.feedback = null;
    this.iniciarTemporizador();
  }

  finalizar(): void {
    this.quizService.guardarPuntuacion(this.auth.getUsuario(), this.puntuacion);
    this.router.navigate(['/resultado'], {
      state: { puntuacion: this.puntuacion, usuario: this.auth.getUsuario(), resultados: this.resultados, total: this.preguntas.length }
    });
  }

  claseOpcion(opcion: string): string {
    if (!this.respondido) return '';
    if (opcion === this.preguntaActual.correcta) return 'correcta';
    if (opcion === this.opcionSeleccionada) return 'incorrecta';
    return '';
  }
}
