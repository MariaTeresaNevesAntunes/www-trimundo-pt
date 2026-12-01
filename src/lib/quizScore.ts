export type QuizLevel = 'facil' | 'medio' | 'dificil';

export const LEVEL_POINTS: Record<QuizLevel, number> = {
  facil: 10,
  medio: 20,
  dificil: 30,
};

export const LEVEL_LABELS: Record<QuizLevel, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  dificil: 'Difícil',
};

export const pointsFor = (level: QuizLevel): number => LEVEL_POINTS[level];

export const maxScore = (questions: { level: QuizLevel }[]): number =>
  questions.reduce((sum, q) => sum + pointsFor(q.level), 0);

/** Título atribuído no fim do jogo, em função da percentagem de pontos obtida. */
export const rankFor = (score: number, max: number): string => {
  const pct = max > 0 ? (score / max) * 100 : 0;
  if (pct >= 90) return 'Mestre dos Triângulos';
  if (pct >= 70) return 'Especialista em Geometria';
  if (pct >= 40) return 'Explorador de Ângulos';
  return 'Aprendiz de Geometria';
};
