import { Injectable } from '@angular/core';
import { Pregunta, PreguntaConOpciones, EntradaRanking } from '../models/pregunta.model';

@Injectable({ providedIn: 'root' })
export class QuizService {

  private preguntas: Pregunta[] = [];
  private readonly RANKING_KEY = 'qa_ranking';

  // ── CSV ──
  parsearCSV(contenido: string): void {
    const lineas = contenido.split(/\r?\n/).filter(l => l.trim());
    const delim  = lineas[0].includes(';') ? ';' : ',';
    const inicio = this.tieneEncabezado(lineas[0]) ? 1 : 0;
    const resultado: Pregunta[] = [];

    for (let i = inicio; i < lineas.length; i++) {
      const cols = this.splitCSV(lineas[i], delim);
      if (cols.length < 5) continue;
      resultado.push({
        pregunta:    cols[0].trim(),
        correcta:    cols[1].trim(),
        incorrecta1: cols[2].trim(),
        incorrecta2: cols[3].trim(),
        incorrecta3: cols[4].trim(),
      });
    }
    this.preguntas = resultado;
  }

  private tieneEncabezado(l: string): boolean {
    const s = l.toLowerCase();
    return s.includes('pregunta') || s.includes('question') || s.includes('correcta');
  }

  private splitCSV(linea: string, delim: string): string[] {
    const res: string[] = [];
    let actual = '';
    let enComillas = false;
    for (const c of linea) {
      if (c === '"') { enComillas = !enComillas; continue; }
      if (c === delim && !enComillas) { res.push(actual); actual = ''; continue; }
      actual += c;
    }
    res.push(actual);
    return res;
  }

  // ── PREGUNTAS ──
  obtenerPreguntasAleatorias(cantidad = 10): PreguntaConOpciones[] {
    const pool = this.mezclar([...this.preguntas]).slice(0, cantidad);
    return pool.map(p => ({
      pregunta: p.pregunta,
      correcta: p.correcta,
      opciones: this.mezclar([p.correcta, p.incorrecta1, p.incorrecta2, p.incorrecta3]),
    }));
  }

  mezclar<T>(arr: T[]): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  hayPreguntas(): boolean  { return this.preguntas.length > 0; }
  totalPreguntas(): number { return this.preguntas.length; }

  // ── RANKING ──
  guardarPuntuacion(usuario: string, puntuacion: number): void {
    const ranking = this.obtenerRanking();
    ranking.push({ usuario, puntuacion, fecha: new Date().toLocaleDateString('es') });
    ranking.sort((a, b) => b.puntuacion - a.puntuacion);
    localStorage.setItem(this.RANKING_KEY, JSON.stringify(ranking.slice(0, 50)));
  }

  obtenerRanking(): EntradaRanking[] {
    try { return JSON.parse(localStorage.getItem(this.RANKING_KEY) || '[]'); }
    catch { return []; }
  }

  obtenerTop10(): EntradaRanking[] { return this.obtenerRanking().slice(0, 10); }
}
