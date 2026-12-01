import type { QuizLevel } from '@/lib/quizScore';

export interface QuizQuestion {
  id: number;
  level: QuizLevel;
  topic: 'Ângulos internos' | 'Ângulos externos' | 'Retas paralelas' | 'Classificação';
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const mestreTriangulosQuestions: QuizQuestion[] = [
  // ---------- Fácil ----------
  {
    id: 1, level: 'facil', topic: 'Ângulos internos',
    question: 'Qual é a soma das amplitudes dos ângulos internos de qualquer triângulo?',
    options: ['90°', '180°', '270°', '360°'], correct: 1,
    explanation: 'Em qualquer triângulo, a soma dos três ângulos internos é sempre 180°, seja qual for a sua forma ou tamanho.',
  },
  {
    id: 2, level: 'facil', topic: 'Classificação',
    question: 'Como se chama um triângulo com os três lados iguais?',
    options: ['Escaleno', 'Isósceles', 'Equilátero', 'Retângulo'], correct: 2,
    explanation: 'Um triângulo com os três lados de igual comprimento é equilátero. Os seus três ângulos também são iguais (60° cada).',
  },
  {
    id: 3, level: 'facil', topic: 'Classificação',
    question: 'Um triângulo que tem um ângulo de 90° classifica-se como…',
    options: ['Retângulo', 'Acutângulo', 'Obtusângulo', 'Equilátero'], correct: 0,
    explanation: 'Um triângulo com um ângulo reto (90°) é um triângulo retângulo. Os outros dois ângulos são obrigatoriamente agudos.',
  },
  {
    id: 4, level: 'facil', topic: 'Ângulos internos',
    question: 'Dois ângulos internos de um triângulo medem 50° e 60°. Quanto mede o terceiro?',
    options: ['60°', '80°', '110°', '70°'], correct: 3,
    explanation: '180° − 50° − 60° = 70°. Basta subtrair a 180° a soma dos dois ângulos conhecidos.',
  },
  {
    id: 5, level: 'facil', topic: 'Classificação',
    question: 'Um triângulo com os três lados de comprimentos diferentes é…',
    options: ['Equilátero', 'Escaleno', 'Isósceles', 'Regular'], correct: 1,
    explanation: 'Quando os três lados têm comprimentos diferentes, o triângulo é escaleno. Os três ângulos também são todos diferentes.',
  },
  {
    id: 6, level: 'facil', topic: 'Retas paralelas',
    question: 'Duas retas cruzam-se e um dos ângulos formados mede 35°. Quanto mede o ângulo verticalmente oposto?',
    options: ['35°', '55°', '145°', '70°'], correct: 0,
    explanation: 'Ângulos verticalmente opostos têm sempre a mesma amplitude, por isso o outro ângulo também mede 35°.',
  },
  {
    id: 7, level: 'facil', topic: 'Retas paralelas',
    question: 'Dois ângulos suplementares somam…',
    options: ['90°', '360°', '180°', '120°'], correct: 2,
    explanation: 'Ângulos suplementares são dois ângulos cuja soma é 180° (um ângulo raso). Os complementares é que somam 90°.',
  },
  {
    id: 8, level: 'facil', topic: 'Ângulos internos',
    question: 'Quanto mede cada ângulo interno de um triângulo equilátero?',
    options: ['45°', '90°', '30°', '60°'], correct: 3,
    explanation: 'Os três ângulos são iguais e somam 180°, logo cada um mede 180° ÷ 3 = 60°.',
  },
  {
    id: 9, level: 'facil', topic: 'Classificação',
    question: 'Um ângulo de 120° classifica-se como…',
    options: ['Agudo', 'Obtuso', 'Reto', 'Raso'], correct: 1,
    explanation: 'Um ângulo obtuso tem amplitude maior do que 90° e menor do que 180°. 120° está nesse intervalo.',
  },

  // ---------- Médio ----------
  {
    id: 10, level: 'medio', topic: 'Retas paralelas',
    question: 'Duas retas paralelas são cortadas por uma secante. Um ângulo mede 70°. Quanto mede o seu ângulo correspondente?',
    options: ['110°', '20°', '70°', '90°'], correct: 2,
    explanation: 'Quando as retas são paralelas, os ângulos correspondentes são iguais. Logo, o ângulo correspondente também mede 70°.',
  },
  {
    id: 11, level: 'medio', topic: 'Retas paralelas',
    question: 'Em duas retas paralelas cortadas por uma secante, os ângulos alternos internos são…',
    options: ['Iguais', 'Suplementares', 'Complementares', 'Sempre retos'], correct: 0,
    explanation: 'Os ângulos alternos internos ficam entre as paralelas, em lados opostos da secante, e têm a mesma amplitude.',
  },
  {
    id: 12, level: 'medio', topic: 'Ângulos externos',
    question: 'Num triângulo, os dois ângulos internos não adjacentes a um ângulo externo medem 40° e 75°. Quanto mede esse ângulo externo?',
    options: ['65°', '105°', '125°', '115°'], correct: 3,
    explanation: 'Pelo teorema do ângulo externo, este é igual à soma dos dois internos não adjacentes: 40° + 75° = 115°.',
  },
  {
    id: 13, level: 'medio', topic: 'Ângulos internos',
    question: 'Num triângulo isósceles, o ângulo formado pelos dois lados iguais mede 40°. Quanto mede cada um dos outros dois ângulos?',
    options: ['40°', '70°', '80°', '140°'], correct: 1,
    explanation: 'Os ângulos da base são iguais: (180° − 40°) ÷ 2 = 140° ÷ 2 = 70° cada.',
  },
  {
    id: 14, level: 'medio', topic: 'Classificação',
    question: 'É possível construir um triângulo com lados de 3 cm, 4 cm e 8 cm?',
    options: [
      'Sim, é um triângulo escaleno',
      'Sim, é um triângulo obtusângulo',
      'Não, porque 3 + 4 é menor do que 8',
      'Não, porque os lados são todos diferentes',
    ], correct: 2,
    explanation: 'Pela desigualdade triangular, cada lado tem de ser menor do que a soma dos outros dois. Como 3 + 4 = 7 e 7 é menor do que 8, o triângulo não existe.',
  },
  {
    id: 15, level: 'medio', topic: 'Ângulos internos',
    question: 'Num triângulo retângulo, um dos ângulos agudos mede 35°. Quanto mede o outro ângulo agudo?',
    options: ['55°', '45°', '65°', '145°'], correct: 0,
    explanation: 'Os dois ângulos agudos de um triângulo retângulo são complementares: 90° − 35° = 55°.',
  },
  {
    id: 16, level: 'medio', topic: 'Retas paralelas',
    question: 'Duas paralelas são cortadas por uma secante. Dois ângulos internos do mesmo lado da secante (co-internos): um mede 110°. Quanto mede o outro?',
    options: ['110°', '90°', '20°', '70°'], correct: 3,
    explanation: 'Ângulos co-internos em retas paralelas são suplementares: 180° − 110° = 70°.',
  },
  {
    id: 17, level: 'medio', topic: 'Classificação',
    question: 'Um triângulo tem ângulos de 30°, 60° e 90°. Quanto aos lados, é…',
    options: ['Equilátero', 'Escaleno', 'Isósceles', 'Não é possível saber'], correct: 1,
    explanation: 'Três ângulos diferentes implicam três lados diferentes (a ângulos diferentes opõem-se lados diferentes). O triângulo é escaleno.',
  },
  {
    id: 18, level: 'medio', topic: 'Classificação',
    question: 'Um triângulo com ângulos de 100°, 50° e 30° classifica-se, quanto aos ângulos, como…',
    options: ['Acutângulo', 'Retângulo', 'Obtusângulo', 'Equiângulo'], correct: 2,
    explanation: 'Tem um ângulo obtuso (100° é maior do que 90°), por isso é um triângulo obtusângulo.',
  },

  // ---------- Difícil ----------
  {
    id: 19, level: 'dificil', topic: 'Ângulos internos',
    question: 'Os ângulos internos de um triângulo medem x, 2x e 3x. Quanto mede o maior ângulo?',
    options: ['90°', '60°', '120°', '100°'], correct: 0,
    explanation: 'x + 2x + 3x = 180° ⟹ 6x = 180° ⟹ x = 30°. O maior ângulo é 3x = 90° (o triângulo é retângulo).',
  },
  {
    id: 20, level: 'dificil', topic: 'Ângulos externos',
    question: 'Um ângulo externo de um triângulo mede 130°. Um dos ângulos internos não adjacentes mede 55°. Quanto mede o outro interno não adjacente?',
    options: ['50°', '85°', '65°', '75°'], correct: 3,
    explanation: 'O ângulo externo é a soma dos dois internos não adjacentes: 130° − 55° = 75°.',
  },
  {
    id: 21, level: 'dificil', topic: 'Ângulos internos',
    question: 'Num triângulo isósceles, cada ângulo da base mede (2x + 10)° e o ângulo do vértice mede x°. Quanto mede o ângulo do vértice?',
    options: ['30°', '32°', '36°', '74°'], correct: 1,
    explanation: '2(2x + 10) + x = 180 ⟹ 5x + 20 = 180 ⟹ x = 32. O ângulo do vértice mede 32° e cada ângulo da base mede 74°.',
  },
  {
    id: 22, level: 'dificil', topic: 'Retas paralelas',
    question: 'Duas paralelas cortadas por uma secante formam dois ângulos alternos internos de amplitudes (3x + 15)° e (5x − 25)°. Quanto mede cada um desses ângulos?',
    options: ['20°', '60°', '75°', '105°'], correct: 2,
    explanation: 'Alternos internos são iguais: 3x + 15 = 5x − 25 ⟹ 2x = 40 ⟹ x = 20. Cada ângulo mede 3 × 20 + 15 = 75°.',
  },
  {
    id: 23, level: 'dificil', topic: 'Classificação',
    question: 'Dois lados de um triângulo medem 7 cm e 10 cm. Quantos valores inteiros (em cm) pode ter o terceiro lado?',
    options: ['13', '12', '14', '17'], correct: 0,
    explanation: 'O terceiro lado tem de ser maior do que 10 − 7 = 3 e menor do que 10 + 7 = 17. Os inteiros possíveis vão de 4 a 16: são 13 valores.',
  },
  {
    id: 24, level: 'dificil', topic: 'Ângulos externos',
    question: 'Qual é a soma dos ângulos externos de um triângulo, considerando um em cada vértice?',
    options: ['180°', '270°', '540°', '360°'], correct: 3,
    explanation: 'Cada externo é suplementar do interno adjacente: 3 × 180° − 180° = 360°. Este resultado é válido para qualquer polígono convexo.',
  },
  {
    id: 25, level: 'dificil', topic: 'Ângulos externos',
    question: 'No triângulo ABC, os ângulos internos em A e B medem (x + 20)° e (2x + 10)°, e o ângulo externo em C mede (4x)°. Quanto mede o ângulo interno em C?',
    options: ['120°', '60°', '70°', '50°'], correct: 1,
    explanation: 'Externo em C = A + B: 4x = 3x + 30 ⟹ x = 30. O externo mede 120°, logo o interno em C mede 180° − 120° = 60°.',
  },
];
