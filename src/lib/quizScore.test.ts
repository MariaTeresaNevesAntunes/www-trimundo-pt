import { describe, it, expect } from 'vitest';
import { pointsFor, maxScore, rankFor } from './quizScore';
import { mestreTriangulosQuestions as qs } from '@/data/mestreTriangulos';

describe('Mestre dos Triângulos', () => {
  it('tem 25 perguntas, todas com uma resposta correta válida', () => {
    expect(qs).toHaveLength(25);
    for (const q of qs) {
      expect(q.options.length).toBe(4);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(q.options.length);
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });

  it('cobre os três níveis de dificuldade', () => {
    expect(qs.filter((q) => q.level === 'facil').length).toBe(9);
    expect(qs.filter((q) => q.level === 'medio').length).toBe(9);
    expect(qs.filter((q) => q.level === 'dificil').length).toBe(7);
  });

  it('dá mais pontos às perguntas mais difíceis', () => {
    expect(pointsFor('facil')).toBe(10);
    expect(pointsFor('medio')).toBe(20);
    expect(pointsFor('dificil')).toBe(30);
    expect(maxScore(qs)).toBe(9 * 10 + 9 * 20 + 7 * 30);
  });

  it('atribui o título conforme a percentagem de pontos', () => {
    expect(rankFor(480, 480)).toBe('Mestre dos Triângulos');
    expect(rankFor(350, 480)).toBe('Especialista em Geometria');
    expect(rankFor(200, 480)).toBe('Explorador de Ângulos');
    expect(rankFor(50, 480)).toBe('Aprendiz de Geometria');
  });
});
