import { Link } from 'react-router-dom';
import { ArrowRight, Ruler, Triangle, Trophy, Shapes } from 'lucide-react';
import { Card } from '@/components/ui/card';
import SEO from '@/components/SEO';

const paginas = [
  {
    to: '/geometria/angulos-paralelas',
    icon: Ruler,
    titulo: 'Ângulos e Retas Paralelas',
    texto: 'Classificação de ângulos (agudo, reto, obtuso, raso e giro), ângulos complementares, suplementares e verticalmente opostos, e os pares formados por duas paralelas cortadas por uma secante.',
    cta: 'Estudar ângulos',
  },
  {
    to: '/geometria/triangulos',
    icon: Triangle,
    titulo: 'Triângulos e Classificação',
    texto: 'Tipos de triângulos quanto aos lados e aos ângulos, desigualdade triangular, soma dos ângulos internos e teorema do ângulo externo, com exemplos resolvidos.',
    cta: 'Estudar triângulos',
  },
  {
    to: '/geometria/triangulos#mestre-dos-triangulos',
    icon: Trophy,
    titulo: 'Jogo: Mestre dos Triângulos',
    texto: 'Quiz de 25 perguntas em três níveis de dificuldade, com pontuação e explicação imediata de cada resposta. Ideal para rever antes de um teste.',
    cta: 'Jogar agora',
  },
];

const Geometria = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Geometria',
    description: 'Secção de Geometria do TriMundo: ângulos, retas paralelas e triângulos.',
    inLanguage: 'pt-PT',
    url: 'https://trimundo.pt/geometria',
    isPartOf: { '@type': 'WebSite', name: 'TriMundo', url: 'https://trimundo.pt' },
  };

  return (
    <>
      <SEO
        title="Geometria | TriMundo"
        description="Aprende geometria passo a passo: ângulos, retas paralelas cortadas por uma secante, classificação de triângulos e o jogo Mestre dos Triângulos."
        keywords="geometria, ângulos, retas paralelas, triângulos, classificação de triângulos, quiz de geometria"
        canonical="https://trimundo.pt/geometria"
        structuredData={structuredData}
      />
      <main className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <header className="text-center mb-12 animate-slide-up">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Shapes className="w-8 h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-gradient">Geometria</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As bases que tornam a trigonometria fácil: ângulos, retas paralelas e triângulos, explicados com figuras e exemplos resolvidos.
            </p>
          </header>

          <section className="mb-12 space-y-4 text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground">Porquê começar pela geometria?</h2>
            <p>
              A palavra «trigonometria» significa, à letra, «medida dos triângulos». Antes de falar em senos e cossenos, é preciso dominar aquilo que eles medem: ângulos e triângulos. Quem sabe classificar um ângulo, reconhecer ângulos iguais entre retas paralelas e usar o facto de os ângulos de um triângulo somarem 180° tem meio caminho andado para resolver qualquer problema de trigonometria.
            </p>
            <p>
              Esta secção segue a ordem em que estes temas são habitualmente ensinados no 3.º ciclo do ensino básico. Começa pelos ângulos e pelas retas paralelas, avança para os triângulos e termina com um jogo que mistura tudo. Cada página inclui teoria explicada com calma, figuras, exemplos resolvidos passo a passo e respostas às dúvidas mais comuns.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Temas de Geometria</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {paginas.map(({ to, icon: Icon, titulo, texto, cta }) => (
                <Link key={to} to={to} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
                  <Card className="math-card h-full flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{titulo}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">{texto}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-primary font-medium">
                      {cta} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 md:p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-3">E depois da geometria?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Quando te sentires à vontade com triângulos, o passo seguinte é o triângulo retângulo e as razões trigonométricas. Nos{' '}
              <Link to="/conceitos" className="text-primary underline underline-offset-2">Conceitos Fundamentais</Link> explicamos o seno, o cosseno e a tangente, e nos{' '}
              <Link to="/angulos-notaveis" className="text-primary underline underline-offset-2">Ângulos Notáveis</Link> encontras os valores exatos para 30°, 45° e 60° — os ângulos dos dois esquadros que usas nas aulas.
            </p>
          </section>
        </div>
      </main>
    </>
  );
};

export default Geometria;
