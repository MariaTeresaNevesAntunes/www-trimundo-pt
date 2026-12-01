import { Link } from 'react-router-dom';
import { ArrowRight, Ruler, Lightbulb, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SEO from '@/components/SEO';
import AngleFigure from '@/components/geometria/AngleFigure';
import ParallelLinesDiagram from '@/components/geometria/ParallelLinesDiagram';

const classificacao = [
  { nome: 'Agudo', graus: 50, intervalo: 'entre 0° e 90°', texto: 'É mais «fechado» do que o canto de uma folha de papel. Exemplos: 30°, 45°, 89°.' },
  { nome: 'Reto', graus: 90, intervalo: 'exatamente 90°', texto: 'É o ângulo do canto de um quadrado. Assinala-se com um pequeno quadrado no vértice.' },
  { nome: 'Obtuso', graus: 130, intervalo: 'entre 90° e 180°', texto: 'É mais «aberto» do que um ângulo reto, mas ainda não forma uma linha. Exemplos: 100°, 135°.' },
  { nome: 'Raso', graus: 180, intervalo: 'exatamente 180°', texto: 'Os dois lados ficam em sentidos opostos, sobre a mesma reta. Equivale a meia-volta.' },
  { nome: 'Giro', graus: 360, intervalo: 'exatamente 360°', texto: 'Corresponde a uma volta completa: o lado final coincide com o lado inicial.' },
];

const pares = [
  {
    nome: 'Ângulos complementares',
    regra: 'α + β = 90°',
    texto: 'Dois ângulos são complementares quando a soma das suas amplitudes é 90°. Juntos formam um ângulo reto. Diz-se que cada um é o complemento do outro.',
    exemplo: 'O complemento de 35° é 90° − 35° = 55°.',
  },
  {
    nome: 'Ângulos suplementares',
    regra: 'α + β = 180°',
    texto: 'Dois ângulos são suplementares quando a soma das suas amplitudes é 180°. Se forem adjacentes, os lados exteriores formam uma reta — é o chamado par linear.',
    exemplo: 'O suplemento de 112° é 180° − 112° = 68°.',
  },
  {
    nome: 'Ângulos verticalmente opostos',
    regra: 'α = β',
    texto: 'Quando duas retas se cruzam, formam quatro ângulos. Os que ficam «frente a frente», com o mesmo vértice e sem lados em comum, são verticalmente opostos e têm sempre a mesma amplitude.',
    exemplo: 'Se um dos ângulos mede 40°, o seu oposto mede 40° e os outros dois medem 140° cada.',
  },
];

const paresParalelas = [
  {
    nome: 'Ângulos correspondentes',
    pares: '1 e 5 · 2 e 6 · 3 e 7 · 4 e 8',
    highlight: [2, 6],
    regra: 'São iguais',
    texto: 'Ocupam a mesma posição em cada um dos cruzamentos: ambos do mesmo lado da secante e ambos acima (ou ambos abaixo) da respetiva paralela. Se «deslizares» a reta r ao longo da secante até coincidir com s, um ângulo fica exatamente por cima do outro.',
  },
  {
    nome: 'Ângulos alternos internos',
    pares: '3 e 6 · 4 e 5',
    highlight: [3, 6],
    regra: 'São iguais',
    texto: 'Ficam na região entre as duas paralelas (internos) e em lados opostos da secante (alternos). Formam a figura de um «Z» — um truque visual muito usado para os reconhecer.',
  },
  {
    nome: 'Ângulos alternos externos',
    pares: '1 e 8 · 2 e 7',
    highlight: [1, 8],
    regra: 'São iguais',
    texto: 'Ficam fora da região entre as paralelas (externos) e em lados opostos da secante (alternos). Cada um é verticalmente oposto a um ângulo de um par de alternos internos, por isso também são iguais.',
  },
  {
    nome: 'Ângulos co-internos (colaterais internos)',
    pares: '3 e 5 · 4 e 6',
    highlight: [4, 6],
    regra: 'São suplementares (somam 180°)',
    texto: 'Ficam entre as paralelas e do mesmo lado da secante. Não são iguais, mas a sua soma é sempre 180°. Formam a figura de um «C» ou «U».',
  },
];

const exemplos = [
  {
    titulo: 'Exemplo 1 — Descobrir os oito ângulos a partir de um',
    enunciado: 'As retas r e s são paralelas e o ângulo 2 mede 65°. Determina a amplitude dos outros sete ângulos.',
    highlight: [2],
    passos: [
      'O ângulo 1 é suplementar do ângulo 2 (formam um ângulo raso sobre a reta r): 180° − 65° = 115°.',
      'O ângulo 3 é verticalmente oposto ao ângulo 2, logo mede 65°. O ângulo 4 é verticalmente oposto ao ângulo 1, logo mede 115°.',
      'O ângulo 6 é correspondente do ângulo 2, logo mede 65°. O ângulo 5 é correspondente do ângulo 1, logo mede 115°.',
      'O ângulo 7 é correspondente do ângulo 3 (65°) e o ângulo 8 é correspondente do ângulo 4 (115°).',
    ],
    resposta: 'Ângulos 2, 3, 6 e 7: 65°. Ângulos 1, 4, 5 e 8: 115°. Repara que só aparecem dois valores diferentes, e que são suplementares.',
  },
  {
    titulo: 'Exemplo 2 — Alternos internos com uma incógnita',
    enunciado: 'As retas r e s são paralelas. O ângulo 3 mede (2x + 10)° e o ângulo 6 mede 70°. Determina x.',
    highlight: [3, 6],
    passos: [
      'Os ângulos 3 e 6 estão entre as paralelas e em lados opostos da secante: são alternos internos.',
      'Como as retas são paralelas, os alternos internos são iguais: 2x + 10 = 70.',
      'Subtraímos 10 aos dois membros: 2x = 60.',
      'Dividimos por 2: x = 30.',
    ],
    resposta: 'x = 30. Verificação: 2 × 30 + 10 = 70° ✓',
  },
  {
    titulo: 'Exemplo 3 — Co-internos com uma incógnita',
    enunciado: 'As retas r e s são paralelas. O ângulo 4 mede (3x)° e o ângulo 6 mede (x + 20)°. Determina a amplitude de cada um.',
    highlight: [4, 6],
    passos: [
      'Os ângulos 4 e 6 estão entre as paralelas e do mesmo lado da secante: são co-internos.',
      'Em retas paralelas, os co-internos são suplementares: 3x + (x + 20) = 180.',
      'Simplificamos: 4x + 20 = 180, logo 4x = 160 e x = 40.',
      'Substituímos: o ângulo 4 mede 3 × 40 = 120° e o ângulo 6 mede 40 + 20 = 60°.',
    ],
    resposta: 'Ângulo 4 = 120° e ângulo 6 = 60°. Verificação: 120° + 60° = 180° ✓',
  },
];

const faqs = [
  {
    q: 'Qual é a diferença entre ângulos complementares e suplementares?',
    a: 'Os ângulos complementares somam 90° (formam um ângulo reto) e os suplementares somam 180° (formam um ângulo raso). Uma mnemónica: «C» vem antes de «S» no alfabeto, tal como 90 vem antes de 180.',
  },
  {
    q: 'Os ângulos correspondentes são sempre iguais?',
    a: 'Não. Só são iguais quando as duas retas cortadas pela secante são paralelas. Se as retas não forem paralelas, continuam a chamar-se correspondentes, mas têm amplitudes diferentes.',
  },
  {
    q: 'Como reconheço ângulos alternos internos num desenho?',
    a: 'Procura a forma de um «Z» (ou de um «Z» ao espelho): os dois ângulos ficam nos «cantos» interiores do Z, entre as paralelas e em lados opostos da secante.',
  },
  {
    q: 'Como posso provar que duas retas são paralelas?',
    a: 'Basta mostrar que um par de ângulos correspondentes, alternos internos ou alternos externos tem a mesma amplitude, ou que um par de ângulos co-internos soma 180°. É o recíproco das propriedades estudadas nesta página.',
  },
];

const AngulosParalelas = () => {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Ângulos e Retas Paralelas',
      description: 'Classificação de ângulos, pares de ângulos e ângulos formados por duas retas paralelas cortadas por uma secante, com exemplos resolvidos.',
      inLanguage: 'pt-PT',
      author: { '@type': 'Person', name: 'Maria Teresa' },
      image: 'https://trimundo.pt/lovable-uploads/fcb8dd65-eb51-481c-9675-5c6e048617c9.png',
      publisher: { '@type': 'Organization', name: 'TriMundo', url: 'https://trimundo.pt' },
      mainEntityOfPage: 'https://trimundo.pt/geometria/angulos-paralelas',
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
        title="Ângulos e Retas Paralelas | TriMundo"
        description="Classificação de ângulos, ângulos complementares, suplementares e verticalmente opostos, e retas paralelas cortadas por uma secante, com exemplos resolvidos."
        keywords="ângulos, retas paralelas, secante, ângulos correspondentes, alternos internos, alternos externos, complementares, suplementares, verticalmente opostos"
        canonical="https://trimundo.pt/geometria/angulos-paralelas"
        structuredData={structuredData}
      />
      <main className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <nav aria-label="Navegação estrutural" className="text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary">Início</Link> ›{' '}
            <Link to="/geometria" className="hover:text-primary">Geometria</Link> ›{' '}
            <span className="text-foreground">Ângulos e Retas Paralelas</span>
          </nav>

          <header className="text-center mb-12 animate-slide-up">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Ruler className="w-8 h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-gradient">Ângulos e Retas Paralelas</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Aprende a classificar ângulos, a reconhecer pares especiais e a descobrir amplitudes desconhecidas quando duas retas paralelas são cortadas por uma secante.
            </p>
          </header>

          {/* O que é um ângulo */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">O que é um ângulo?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Um <strong className="text-foreground">ângulo</strong> é a região do plano limitada por duas semirretas com a mesma origem. A essa origem comum chamamos <strong className="text-foreground">vértice</strong> e às duas semirretas chamamos <strong className="text-foreground">lados</strong> do ângulo. A medida da «abertura» entre os lados é a <strong className="text-foreground">amplitude</strong>, que nesta página exprimimos em graus (°). Uma volta completa corresponde a 360°, por isso 1° é a 360.ª parte de uma volta.
              </p>
              <p>
                A amplitude não depende do comprimento dos lados que desenhamos: um ângulo de 60° continua a medir 60° quer os seus lados tenham 2 cm ou 2 km. O que conta é apenas quanto um lado «rodou» em relação ao outro. Para medir ângulos no papel usa-se o transferidor; no dia a dia encontramo-los nos ponteiros do relógio, na inclinação de uma rampa ou na abertura de uma tesoura.
              </p>
            </div>
          </section>

          {/* Classificação */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Classificação de ângulos quanto à amplitude</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Conforme a sua amplitude, um ângulo recebe um nome próprio. Estes cinco tipos são a base de toda a geometria — e também da trigonometria, onde os ângulos agudos e retos têm um papel central.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {classificacao.map((c) => (
                <Card key={c.nome} className="math-card !p-4">
                  <AngleFigure degrees={c.graus} label={`Ângulo ${c.nome.toLowerCase()}`} />
                  <h3 className="text-lg font-semibold text-foreground text-center mt-2">Ângulo {c.nome.toLowerCase()}</h3>
                  <p className="text-center mb-2"><Badge variant="secondary">{c.intervalo}</Badge></p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.texto}</p>
                </Card>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mt-6">
              Há ainda dois casos menos habituais: o <strong className="text-foreground">ângulo nulo</strong> (0°, em que os dois lados coincidem) e o <strong className="text-foreground">ângulo côncavo</strong> (entre 180° e 360°). Aos ângulos entre 0° e 180° chamamos convexos.
            </p>
          </section>

          {/* Pares de ângulos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Pares de ângulos</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Muitas vezes o que interessa não é um ângulo isolado, mas a relação entre dois ângulos. Conhecer estas relações permite calcular uma amplitude sem a medir.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pares.map((p) => (
                <Card key={p.nome} className="math-card">
                  <CardHeader className="p-0 mb-3">
                    <CardTitle className="text-lg">{p.nome}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-3">
                    <p className="font-mono text-lg text-primary font-semibold">{p.regra}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.texto}</p>
                    <p className="text-sm text-foreground bg-muted/50 rounded-lg p-3"><strong>Exemplo:</strong> {p.exemplo}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-border bg-card p-5 flex gap-3">
              <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-1" />
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Porque é que os verticalmente opostos são iguais?</strong> Se dois ângulos opostos medem α e γ, e β é o ângulo que fica entre eles, então α + β = 180° e γ + β = 180° (são pares lineares). Subtraindo β em ambas as igualdades, obtemos α = γ.
              </p>
            </div>
          </section>

          {/* Paralelas e secante */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Duas retas paralelas cortadas por uma secante</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-8">
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Duas retas do mesmo plano são <strong className="text-foreground">paralelas</strong> quando nunca se intersetam, por mais que as prolonguemos — mantêm sempre a mesma distância entre si, como os carris de uma linha de comboio. Escreve-se r ∥ s.
                </p>
                <p>
                  Uma <strong className="text-foreground">secante</strong> (ou transversal) é uma reta que corta as outras duas. Ao cruzar as paralelas r e s, a secante t forma <strong className="text-foreground">oito ângulos</strong>: quatro em cada ponto de interseção. Na figura estão numerados de 1 a 8.
                </p>
                <p>
                  Os ângulos 3, 4, 5 e 6 ficam entre as paralelas e chamam-se <strong className="text-foreground">internos</strong>. Os ângulos 1, 2, 7 e 8 ficam do lado de fora e chamam-se <strong className="text-foreground">externos</strong>. A partir daqui definem-se os pares que vais encontrar em todos os exercícios.
                </p>
              </div>
              <Card className="p-4">
                <ParallelLinesDiagram caption="Retas paralelas r e s cortadas pela secante t: oito ângulos numerados." />
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paresParalelas.map((p) => (
                <Card key={p.nome} className="math-card">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{p.nome}</h3>
                  <p className="mb-3"><Badge>{p.regra}</Badge></p>
                  <ParallelLinesDiagram highlight={p.highlight} className="mb-3" />
                  <p className="text-muted-foreground leading-relaxed mb-2">{p.texto}</p>
                  <p className="text-sm text-foreground"><strong>Pares na figura:</strong> {p.pares}</p>
                </Card>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card p-5 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-1" />
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Atenção:</strong> estas igualdades só são válidas porque as retas são paralelas. O recíproco também é verdadeiro e muito útil: se uma secante formar com duas retas um par de ângulos correspondentes (ou alternos) iguais, então essas duas retas são paralelas.
              </p>
            </div>
          </section>

          {/* Exemplos resolvidos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Exemplos resolvidos passo a passo</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Em todos os exemplos usamos a numeração da figura acima. A estratégia é sempre a mesma: identificar o tipo de par, escrever a relação (iguais ou suplementares) e resolver.
            </p>
            <div className="space-y-6">
              {exemplos.map((ex) => (
                <Card key={ex.titulo} className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{ex.titulo}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                    <div className="md:col-span-2">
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
                    </div>
                    <ParallelLinesDiagram highlight={ex.highlight} />
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Resumo */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Resumo rápido</h2>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-left">
                <thead className="bg-muted/50 text-foreground">
                  <tr>
                    <th className="p-3 font-semibold">Par de ângulos</th>
                    <th className="p-3 font-semibold">Onde ficam</th>
                    <th className="p-3 font-semibold">Relação</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-t border-border"><td className="p-3">Complementares</td><td className="p-3">Quaisquer dois ângulos</td><td className="p-3">Somam 90°</td></tr>
                  <tr className="border-t border-border"><td className="p-3">Suplementares</td><td className="p-3">Quaisquer dois ângulos</td><td className="p-3">Somam 180°</td></tr>
                  <tr className="border-t border-border"><td className="p-3">Verticalmente opostos</td><td className="p-3">Mesmo vértice, frente a frente</td><td className="p-3">Iguais</td></tr>
                  <tr className="border-t border-border"><td className="p-3">Correspondentes</td><td className="p-3">Mesma posição nos dois cruzamentos</td><td className="p-3">Iguais (retas paralelas)</td></tr>
                  <tr className="border-t border-border"><td className="p-3">Alternos internos</td><td className="p-3">Entre as paralelas, lados opostos da secante</td><td className="p-3">Iguais (retas paralelas)</td></tr>
                  <tr className="border-t border-border"><td className="p-3">Alternos externos</td><td className="p-3">Fora das paralelas, lados opostos da secante</td><td className="p-3">Iguais (retas paralelas)</td></tr>
                  <tr className="border-t border-border"><td className="p-3">Co-internos</td><td className="p-3">Entre as paralelas, mesmo lado da secante</td><td className="p-3">Somam 180° (retas paralelas)</td></tr>
                </tbody>
              </table>
            </div>
          </section>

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

          {/* Próximo passo */}
          <section className="rounded-2xl border border-primary/30 bg-card p-6 md:p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Próximo passo: triângulos</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-5">
              As retas paralelas são a chave para demonstrar que a soma dos ângulos internos de um triângulo é 180°. Vê como, e depois põe-te à prova no jogo «Mestre dos Triângulos».
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/geometria/triangulos" className="btn-primary inline-flex items-center gap-2">
                Triângulos e Classificação <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/geometria/triangulos#mestre-dos-triangulos" className="btn-secondary inline-flex items-center gap-2">
                Jogar Mestre dos Triângulos
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default AngulosParalelas;
