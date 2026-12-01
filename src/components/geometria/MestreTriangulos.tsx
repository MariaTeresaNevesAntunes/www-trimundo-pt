import { useMemo, useState } from 'react';
import { Trophy, CheckCircle2, XCircle, RotateCcw, Play, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { mestreTriangulosQuestions } from '@/data/mestreTriangulos';
import { LEVEL_LABELS, LEVEL_POINTS, QuizLevel, maxScore, pointsFor, rankFor } from '@/lib/quizScore';

type Mode = 'todos' | QuizLevel;

const MODES: { id: Mode; title: string; note: string }[] = [
  { id: 'todos', title: 'Desafio completo', note: 'As 25 perguntas, do fácil ao difícil' },
  { id: 'facil', title: 'Fácil', note: `${LEVEL_POINTS.facil} pontos por resposta certa` },
  { id: 'medio', title: 'Médio', note: `${LEVEL_POINTS.medio} pontos por resposta certa` },
  { id: 'dificil', title: 'Difícil', note: `${LEVEL_POINTS.dificil} pontos por resposta certa` },
];

const MestreTriangulos = () => {
  const [mode, setMode] = useState<Mode | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(
    () => (mode && mode !== 'todos' ? mestreTriangulosQuestions.filter((q) => q.level === mode) : mestreTriangulosQuestions),
    [mode],
  );
  const total = questions.length;
  const max = maxScore(questions);
  const current = questions[index];

  const start = (m: Mode) => {
    setMode(m);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setHits(0);
    setFinished(false);
  };

  const answer = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === current.correct) {
      setScore((s) => s + pointsFor(current.level));
      setHits((h) => h + 1);
    }
  };

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  return (
    <section
      id="mestre-dos-triangulos"
      aria-labelledby="mestre-titulo"
      className="scroll-mt-24 rounded-2xl border border-primary/30 bg-card shadow-medium overflow-hidden"
    >
      <div className="hero-gradient px-6 py-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <Trophy className="w-8 h-8 text-primary-foreground" />
          <h2 id="mestre-titulo" className="text-2xl md:text-3xl font-bold text-primary-foreground">
            Jogo: Mestre dos Triângulos
          </h2>
        </div>
        <p className="text-primary-foreground/90 mt-2 max-w-2xl mx-auto">
          25 perguntas sobre ângulos internos, ângulos externos, retas paralelas e classificação de triângulos.
        </p>
      </div>

      <div className="p-6 md:p-8">
        {/* Ecrã inicial */}
        {mode === null && (
          <div>
            <p className="text-center text-muted-foreground mb-6">
              Escolhe o nível. Depois de cada resposta vês logo a solução explicada. As perguntas mais difíceis valem mais pontos.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {MODES.map((m) => {
                const n = m.id === 'todos' ? mestreTriangulosQuestions.length : mestreTriangulosQuestions.filter((q) => q.level === m.id).length;
                return (
                  <button
                    key={m.id}
                    onClick={() => start(m.id)}
                    className="text-left rounded-xl border border-border bg-background p-5 transition-all hover:border-primary hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-lg text-foreground flex items-center gap-2">
                        <Play className="w-4 h-4 text-primary" />
                        {m.title}
                      </span>
                      <Badge variant="secondary">{n} perguntas</Badge>
                    </span>
                    <span className="block text-sm text-muted-foreground mt-2">{m.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Pergunta */}
        {mode !== null && !finished && current && (
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="font-medium text-foreground" data-testid="quiz-progresso">
                Pergunta {index + 1} de {total}
              </span>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{current.topic}</Badge>
                <Badge>{LEVEL_LABELS[current.level]} · {pointsFor(current.level)} pts</Badge>
              </div>
            </div>
            <Progress value={((index + (selected !== null ? 1 : 0)) / total) * 100} className="h-2 mb-2" />
            <p className="text-sm text-muted-foreground mb-6" data-testid="quiz-pontuacao">
              Pontuação: <span className="font-semibold text-foreground">{score}</span> / {max} pontos
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-5 leading-snug">{current.question}</h3>

            <div className="grid gap-3">
              {current.options.map((opt, i) => {
                const isCorrect = i === current.correct;
                const isChosen = i === selected;
                let cls = 'border-border bg-background hover:border-primary';
                if (selected !== null) {
                  if (isCorrect) cls = 'border-secondary bg-secondary/20';
                  else if (isChosen) cls = 'border-destructive bg-destructive/10';
                  else cls = 'border-border bg-background opacity-60';
                }
                return (
                  <button
                    key={i}
                    onClick={() => answer(i)}
                    disabled={selected !== null}
                    data-testid={`quiz-opcao-${i}`}
                    className={`flex items-center justify-between gap-3 text-left rounded-lg border-2 px-4 py-3 font-medium text-foreground transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${cls}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0 text-foreground" aria-label="Resposta correta" />}
                    {selected !== null && isChosen && !isCorrect && <XCircle className="w-5 h-5 shrink-0 text-destructive" aria-label="Resposta errada" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-6 animate-scale-in" role="status">
                <div className="rounded-lg border border-border bg-muted/40 p-4">
                  <p className="font-semibold text-foreground mb-1 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-primary" />
                    {selected === current.correct
                      ? `Certo! +${pointsFor(current.level)} pontos`
                      : `Não é essa. A resposta correta é: ${current.options[current.correct]}`}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">{current.explanation}</p>
                </div>
                <div className="flex justify-end mt-4">
                  <Button onClick={next}>{index + 1 >= total ? 'Ver resultado' : 'Próxima pergunta'}</Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Resultado */}
        {mode !== null && finished && (
          <div className="max-w-xl mx-auto text-center animate-scale-in">
            <Trophy className="w-14 h-14 text-primary mx-auto mb-3" />
            <p className="text-sm uppercase tracking-wide text-muted-foreground">O teu título</p>
            <p className="text-2xl font-bold text-gradient mb-4" data-testid="quiz-titulo-final">{rankFor(score, max)}</p>
            <p className="text-4xl font-bold text-foreground" data-testid="quiz-resultado">
              {score} <span className="text-xl font-medium text-muted-foreground">/ {max} pontos</span>
            </p>
            <p className="text-muted-foreground mt-2">
              Acertaste {hits} de {total} perguntas.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Button onClick={() => start(mode)}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Jogar novamente
              </Button>
              <Button variant="outline" onClick={() => setMode(null)}>
                Escolher outro nível
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MestreTriangulos;
