import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Triangle, Trophy, ArrowLeft, Lightbulb } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import TriangleFigure from '@/components/geometria/TriangleFigure';
import MestreTriangulos from '@/components/geometria/MestreTriangulos';

const porLados: { nome: string; pontos: [number, number][]; regra: string; texto: string }[] = [
  {
    nome: 'Equilátero',
    pontos: [[20, 90], [100, 90], [60, 20.7]],
    regra: '3 lados iguais',
    texto: 'Os três lados têm o mesmo comprimento e, por consequência, os três ângulos também são iguais: cada um mede 60°. É o triângulo mais «regular» que existe.',
  },
  {
    nome: 'Isósceles',
    pontos: [[32, 90], [88, 90], [60, 12]],
    regra: '2 lados iguais',
    texto: 'Tem (pelo menos) dois lados iguais. O terceiro lado chama-se base, e os dois ângulos junto à base — os ângulos da base — são sempre iguais entre si.',
  },
  {
    nome: 'Escaleno',
    pontos: [[10, 90], [110, 90], [84, 28]],
    regra: '3 lados diferentes',
    texto: 'Os três lados têm comprimentos diferentes, logo os três ângulos também são todos diferentes. A maioria dos triângulos que desenhas «ao acaso» são escalenos.',
  },
];

const porAngulos: { nome: string; pontos: [number, number][]; regra: string; texto: string; reto?: number }[] = [
  {
    nome: 'Acutângulo',
    pontos: [[15, 90], [105, 90], [66, 18]],
    regra: '3 ângulos agudos',
    texto: 'Os três ângulos internos são agudos, isto é, todos medem menos de 90°. Exemplo: 50°, 60° e 70°.',
  },
  {
    nome: 'Retângulo',
    pontos: [[22, 90], [104, 90], [22, 22]],
    reto: 0,
    regra: '1 ângulo reto',
    texto: 'Tem um ângulo de 90°. O lado oposto ao ângulo reto é a hipotenusa (o maior lado) e os outros dois são os catetos. É o triângulo da trigonometria e do Teorema de Pitágoras.',
  },
  {
    nome: 'Obtusângulo',
    pontos: [[42, 90], [115, 90], [6, 46]],
    regra: '1 ângulo obtuso',
    texto: 'Tem um ângulo obtuso, ou seja, maior do que 90°. Os outros dois são obrigatoriamente agudos. Exemplo: 110°, 40° e 30°.',
  },
];

const exemplos = [
  {
    titulo: 'Exemplo 1 — Será que o triângulo existe?',
    enunciado: 'Verifica se é possível construir triângulos com lados de (a) 5 cm, 7 cm e 10 cm; (b) 2 cm, 3 cm e 6 cm.',
    passos: [
      'Basta comparar o lado maior com a soma dos outros dois (se o maior passar no teste, os outros passam automaticamente).',
      '(a) O lado maior é 10. Soma dos outros dois: 5 + 7 = 12. Como 10 é menor do que 12, o triângulo existe.',
      '(b) O lado maior é 6. Soma dos outros dois: 2 + 3 = 5. Como 6 é maior do que 5, os dois lados menores «não chegam» um ao outro.',
    ],
    resposta: '(a) Sim, existe — e é escaleno. (b) Não existe nenhum triângulo com essas medidas.',
  },
  {
    titulo: 'Exemplo 2 — Descobrir o terceiro ângulo e classificar',
    enunciado: 'Num triângulo, dois ângulos internos medem 35° e 55°. Determina o terceiro ângulo e classifica o triângulo.',
    passos: [
      'A soma dos ângulos internos é 180°: 35° + 55° + x = 180°.',
      'Somamos os ângulos conhecidos: 90° + x = 180°.',
      'Logo x = 180° − 90° = 90°.',
      'Um dos ângulos é reto e os três ângulos são diferentes, por isso os três lados também são diferentes.',
    ],
    resposta: 'O terceiro ângulo mede 90°. O triângulo é retângulo (quanto aos ângulos) e escaleno (quanto aos lados).',
  },
  {
    titulo: 'Exemplo 3 — Triângulo isósceles',
    enunciado: 'Num triângulo isósceles, o ângulo oposto à base mede 30°. Quanto mede cada ângulo da base?',
    passos: [
      'Os dois ângulos da base são iguais; chamamos x a cada um.',
      'Soma dos ângulos internos: 30° + x + x = 180°.',
      '2x = 150°, logo x = 75°.',
    ],
    resposta: 'Cada ângulo da base mede 75°. Verificação: 30° + 75° + 75° = 180° ✓',
  },
  {
    titulo: 'Exemplo 4 — Teorema do ângulo externo',
    enunciado: 'Um ângulo externo de um triângulo mede 128°. Um dos ângulos internos não adjacentes mede 53°. Determina os outros dois ângulos internos.',
    passos: [
      'O ângulo externo é igual à soma dos dois internos não adjacentes: 128° = 53° + x.',
      'Logo x = 128° − 53° = 75°.',
      'O interno adjacente ao ângulo externo é o seu suplemento: 180° − 128° = 52°.',
    ],
    resposta: 'Os ângulos internos são 53°, 75° e 52°. Verificação: 53° + 75° + 52° = 180° ✓',
  },
];

const faqs = [
  {
    q: 'Um triângulo pode ter dois ângulos retos?',
    a: 'Não. Dois ângulos retos somariam já 180°, e não sobraria amplitude para o terceiro ângulo. Pela mesma razão, um triângulo também não pode ter dois ângulos obtusos.',
  },
  {
    q: 'Um triângulo equilátero também é isósceles?',
    a: 'Depende da definição adotada. Se «isósceles» significar «pelo menos dois lados iguais», então todo o triângulo equilátero é também isósceles. Em muitos manuais escolares, porém, usa-se «exatamente dois lados iguais» e os dois tipos ficam separados. Confirma qual é a definição usada nas tuas aulas.',
  },
  {
    q: 'Como classifico um triângulo conhecendo apenas os ângulos?',
    a: 'Quanto aos ângulos: se o maior for menor do que 90° é acutângulo, se for igual a 90° é retângulo e se for maior do que 90° é obtusângulo. Quanto aos lados: três ângulos iguais indicam um triângulo equilátero, dois ângulos iguais um isósceles e três ângulos diferentes um escaleno.',
  },
  {
    q: 'Para que serve a desigualdade triangular?',
    a: 'Serve para verificar se três comprimentos podem formar um triângulo e para limitar o comprimento de um lado desconhecido: o terceiro lado é sempre maior do que a diferença e menor do que a soma dos outros dois.',
  },
  {
    q: 'O que é o ângulo externo de um triângulo?',
    a: 'É o ângulo formado por um lado do triângulo e pelo prolongamento do lado adjacente. É suplementar do ângulo interno com o mesmo vértice e igual à soma dos dois ângulos internos não adjacentes.',
  },
];

const stroke = 'hsl(var(--primary))';
const accent = 'hsl(var(--accent))';
const ink = 'hsl(var(--foreground))';

const Triangulos = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const irParaJogo = () =>
    document.getElementById('mestre-dos-triangulos')?.scrollIntoView({ behavior: 'smooth' });

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Triângulos e Classificação',
      description: 'Classificação de triângulos quanto aos lados e aos ângulos, desigualdade triangular, soma dos ângulos internos e teorema do ângulo externo.',
      inLanguage: 'pt-PT',
      author: { '@type': 'Person', name: 'Maria Teresa' },
      image: 'https://trimundo.pt/lovable-uploads/fcb8dd65-eb51-481c-9675-5c6e048617c9.png',
      publisher: { '@type': 'Organization', name: 'TriMundo', url: 'https://trimundo.pt' },
      mainEntityOfPage: 'https://trimundo.pt/geometria/triangulos',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      <SEO
        ogType="article"
        title="Triângulos e Classificação | TriMundo"
        description="Classificação de triângulos quanto aos lados e aos ângulos, desigualdade triangular, soma dos ângulos internos, ângulo externo e o jogo Mestre dos Triângulos."
        keywords="triângulos, classificação de triângulos, equilátero, isósceles, escaleno, acutângulo, retângulo, obtusângulo, desigualdade triangular, ângulo externo, quiz"
        canonical="https://trimundo.pt/geometria/triangulos"
        structuredData={structuredData}
      />
      <main className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <nav aria-label="Navegação estrutural" className="text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary">Início</Link> ›{' '}
            <Link to="/geometria" className="hover:text-primary">Geometria</Link> ›{' '}
            <span className="text-foreground">Triângulos e Classificação</span>
          </nav>

          <header className="text-center mb-12 animate-slide-up">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Triangle className="w-8 h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-gradient">Triângulos e Classificação</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              Fica a conhecer os tipos de triângulos e as três propriedades que todos eles cumprem — e depois testa o que aprendeste num jogo de 25 perguntas.
            </p>
            <Button size="lg" onClick={irParaJogo}>
              <Trophy className="w-5 h-5 mr-2" />
              Jogar Mestre dos Triângulos
            </Button>
          </header>

          {/* O que é */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">O que é um triângulo?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Um <strong className="text-foreground">triângulo</strong> é um polígono com três lados. Tem três <strong className="text-foreground">vértices</strong> (os pontos onde os lados se encontram), três <strong className="text-foreground">lados</strong> e três <strong className="text-foreground">ângulos internos</strong>. Habitualmente designam-se os vértices por letras maiúsculas — A, B e C — e escreve-se «triângulo [ABC]». O lado oposto a cada vértice recebe a mesma letra em minúscula: o lado a fica em frente ao vértice A, e assim por diante.
              </p>
              <p>
                É o polígono mais simples que existe e também o mais rígido: três barras unidas pelas pontas não se deformam, ao contrário de quatro. É por isso que encontras triângulos em pontes, telhados, gruas e torres. Qualquer outro polígono pode ser dividido em triângulos, o que faz deles a peça fundamental da geometria — e o ponto de partida da trigonometria.
              </p>
              <p>
                Os triângulos classificam-se de duas formas independentes: olhando para os <strong className="text-foreground">lados</strong> ou olhando para os <strong className="text-foreground">ângulos</strong>.
              </p>
            </div>
          </section>

          {/* Quanto aos lados */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Classificação quanto aos lados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {porLados.map((t) => (
                <Card key={t.nome} className="math-card">
                  <TriangleFigure points={t.pontos} label={`Triângulo ${t.nome.toLowerCase()}`} />
                  <h3 className="text-xl font-semibold text-foreground text-center mt-2">Triângulo {t.nome.toLowerCase()}</h3>
                  <p className="text-center mb-3"><Badge variant="secondary">{t.regra}</Badge></p>
                  <p className="text-muted-foreground leading-relaxed">{t.texto}</p>
                </Card>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-border bg-card p-5 flex gap-3">
              <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-1" />
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Lados e ângulos andam juntos:</strong> num triângulo, a lados iguais opõem-se ângulos iguais, e ao maior lado opõe-se sempre o maior ângulo. Por isso podes reconhecer um triângulo isósceles tanto pelos dois lados iguais como pelos dois ângulos iguais.
              </p>
            </div>
          </section>

          {/* Quanto aos ângulos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Classificação quanto aos ângulos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {porAngulos.map((t) => (
                <Card key={t.nome} className="math-card">
                  <TriangleFigure points={t.pontos} rightAngleAt={t.reto} label={`Triângulo ${t.nome.toLowerCase()}`} />
                  <h3 className="text-xl font-semibold text-foreground text-center mt-2">Triângulo {t.nome.toLowerCase()}</h3>
                  <p className="text-center mb-3"><Badge variant="secondary">{t.regra}</Badge></p>
                  <p className="text-muted-foreground leading-relaxed">{t.texto}</p>
                </Card>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mt-6">
              As duas classificações combinam-se. Um esquadro com ângulos de 45°, 45° e 90° é um triângulo <strong className="text-foreground">retângulo isósceles</strong>; o outro esquadro, de 30°, 60° e 90°, é <strong className="text-foreground">retângulo escaleno</strong>. Nem todas as combinações são possíveis: um triângulo equilátero tem os três ângulos de 60°, por isso é sempre acutângulo — não existe um triângulo «equilátero retângulo».
            </p>
          </section>

          {/* Desigualdade triangular */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Propriedade 1: desigualdade triangular</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nem todos os conjuntos de três comprimentos formam um triângulo. A regra é a seguinte: <strong className="text-foreground">em qualquer triângulo, o comprimento de cada lado é menor do que a soma dos comprimentos dos outros dois</strong>.
              </p>
              <p className="font-mono text-lg text-primary font-semibold text-center bg-card border border-border rounded-xl p-4">
                {'a < b + c   ·   b < a + c   ·   c < a + b'}
              </p>
              <p>
                A ideia é intuitiva: o caminho mais curto entre dois pontos é o segmento de reta que os une. Ir de A a B diretamente (lado c) é sempre mais curto do que passar primeiro por C (lados b + a). Se a soma dos dois lados menores for igual ao lado maior, os três pontos ficam alinhados e o «triângulo» achata-se num segmento; se for menor, os dois lados nem sequer se tocam.
              </p>
              <p>
                Uma consequência prática: conhecidos dois lados, o terceiro tem de ser <strong className="text-foreground">maior do que a diferença e menor do que a soma</strong> desses dois. Com lados de 4 cm e 9 cm, o terceiro lado está obrigatoriamente entre 5 cm e 13 cm (sem incluir estes valores).
              </p>
            </div>
          </section>

          {/* Soma dos ângulos internos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Propriedade 2: a soma dos ângulos internos é 180°</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Em <strong className="text-foreground">qualquer</strong> triângulo — grande ou pequeno, equilátero ou escaleno — a soma das amplitudes dos três ângulos internos é sempre 180°: <span className="font-mono text-primary font-semibold">α + β + γ = 180°</span>.
                </p>
                <p>
                  A demonstração usa as{' '}
                  <Link to="/geometria/angulos-paralelas" className="text-primary underline underline-offset-2">retas paralelas</Link>. Traça-se pelo vértice C uma reta paralela ao lado [AB]. Os lados [AC] e [BC] funcionam como secantes, por isso:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>o ângulo à esquerda de C é alterno interno de α, logo mede α;</li>
                  <li>o ângulo à direita de C é alterno interno de β, logo mede β.</li>
                </ul>
                <p>
                  Os três ângulos com vértice em C — α, γ e β — formam juntos um ângulo raso sobre a reta paralela. Portanto α + γ + β = 180°.
                </p>
              </div>
              <Card className="p-4">
                <svg viewBox="0 0 380 220" role="img" aria-label="Triângulo ABC com uma reta paralela ao lado AB a passar pelo vértice C" className="w-full max-w-md h-auto mx-auto">
                  <line x1="30" y1="60" x2="350" y2="60" stroke={accent} strokeWidth="2.5" strokeDasharray="7 5" />
                  <polygon points="60,180 300,180 200,60" fill="hsl(var(--primary) / 0.1)" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
                  <text x="42" y="196" fontSize="16" fontWeight="600" fill={ink}>A</text>
                  <text x="306" y="196" fontSize="16" fontWeight="600" fill={ink}>B</text>
                  <text x="194" y="46" fontSize="16" fontWeight="600" fill={ink}>C</text>
                  <text x="88" y="172" fontSize="16" fill={ink}>α</text>
                  <text x="262" y="172" fontSize="16" fill={ink}>β</text>
                  <text x="194" y="92" fontSize="16" fill={ink}>γ</text>
                  <text x="158" y="78" fontSize="16" fill={accent} fontWeight="600">α</text>
                  <text x="232" y="78" fontSize="16" fill={accent} fontWeight="600">β</text>
                </svg>
                <p className="text-sm text-muted-foreground text-center mt-2">A reta a tracejado é paralela a [AB]. Em C, os ângulos α, γ e β formam um ângulo raso.</p>
              </Card>
            </div>
            <p className="text-muted-foreground leading-relaxed mt-6">
              Desta propriedade resultam factos muito úteis: um triângulo tem no máximo um ângulo reto ou um ângulo obtuso; num triângulo retângulo, os dois ângulos agudos são complementares (somam 90°); e num triângulo equilátero cada ângulo mede 180° ÷ 3 = 60°.
            </p>
          </section>

          {/* Ângulo externo */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Propriedade 3: teorema do ângulo externo</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <Card className="p-4 order-last lg:order-first">
                <svg viewBox="0 0 400 220" role="img" aria-label="Triângulo ABC com o lado AB prolongado para além de B, formando o ângulo externo delta" className="w-full max-w-md h-auto mx-auto">
                  <polygon points="50,170 250,170 190,50" fill="hsl(var(--primary) / 0.1)" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
                  <line x1="250" y1="170" x2="370" y2="170" stroke={accent} strokeWidth="3" strokeDasharray="7 5" strokeLinecap="round" />
                  <path d="M 284 170 A 34 34 0 0 0 234.8 139.6" fill="none" stroke={accent} strokeWidth="2.5" />
                  <text x="32" y="188" fontSize="16" fontWeight="600" fill={ink}>A</text>
                  <text x="246" y="192" fontSize="16" fontWeight="600" fill={ink}>B</text>
                  <text x="184" y="38" fontSize="16" fontWeight="600" fill={ink}>C</text>
                  <text x="374" y="188" fontSize="16" fontWeight="600" fill={ink}>D</text>
                  <text x="82" y="163" fontSize="16" fill={ink}>α</text>
                  <text x="184" y="84" fontSize="16" fill={ink}>β</text>
                  <text x="218" y="163" fontSize="16" fill={ink}>γ</text>
                  <text x="276" y="138" fontSize="17" fontWeight="700" fill={accent}>δ = α + β</text>
                </svg>
                <p className="text-sm text-muted-foreground text-center mt-2">O ângulo externo δ, em B, é igual à soma dos internos α e β.</p>
              </Card>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Se prolongares um lado do triângulo para além de um vértice, obténs um <strong className="text-foreground">ângulo externo</strong>: o ângulo entre esse prolongamento e o outro lado que parte do mesmo vértice. Na figura, prolongámos [AB] até D e o ângulo externo é δ.
                </p>
                <p>
                  O teorema diz: <strong className="text-foreground">a amplitude de um ângulo externo é igual à soma das amplitudes dos dois ângulos internos não adjacentes</strong>.
                </p>
                <p>A justificação cabe em duas linhas:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>δ e γ formam um ângulo raso: δ + γ = 180°;</li>
                  <li>os ângulos internos somam 180°: α + β + γ = 180°.</li>
                </ul>
                <p>
                  Comparando as duas igualdades, conclui-se que <span className="font-mono text-primary font-semibold">δ = α + β</span>. Segue-se também que um ângulo externo é sempre maior do que qualquer um dos internos não adjacentes, e que a soma dos três ângulos externos (um por vértice) é 360°.
                </p>
              </div>
            </div>
          </section>

          {/* Exemplos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Exemplos resolvidos passo a passo</h2>
            <div className="space-y-6">
              {exemplos.map((ex) => (
                <Card key={ex.titulo} className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{ex.titulo}</h3>
                  <p className="text-foreground mb-4">{ex.enunciado}</p>
                  <ol className="space-y-2 mb-4">
                    {ex.passos.map((p, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                        <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center mt-0.5">{i + 1}</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="rounded-lg bg-secondary/20 border border-secondary p-3 text-foreground">
                    <strong>Resposta:</strong> {ex.resposta}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          {/* Jogo */}
          <div className="mb-12">
            <MestreTriangulos />
          </div>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Perguntas frequentes</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <Card key={f.q} className="p-5">
                  <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                </Card>
              ))}
            </div>
          </section>

          <div className="text-center">
            <Link to="/geometria/angulos-paralelas" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
              <ArrowLeft className="w-4 h-4" /> Rever Ângulos e Retas Paralelas
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default Triangulos;
