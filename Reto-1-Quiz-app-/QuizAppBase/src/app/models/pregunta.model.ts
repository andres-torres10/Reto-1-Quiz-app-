export interface Pregunta {
  pregunta: string;
  correcta: string;
  incorrecta1: string;
  incorrecta2: string;
  incorrecta3: string;
}

export interface PreguntaConOpciones {
  pregunta: string;
  correcta: string;
  opciones: string[];
}

export interface EntradaRanking {
  usuario: string;
  puntuacion: number;
  fecha: string;
}
