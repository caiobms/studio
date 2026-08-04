'use client';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  RotateCcw, 
  Layers, 
  Zap, 
  ScrollText, 
  Crown, 
  User, 
  MapPin, 
  Sword, 
  AlertTriangle,
  History
} from 'lucide-react';
import Link from 'next/link';

const sections = [
  { id: 'objetivo', title: 'O Objetivo do Jogo', icon: Target },
  { id: 'turno', title: 'O Turno do Jogador', icon: RotateCcw },
  { id: 'tipos', title: 'Tipos de Cartas', icon: Layers },
  { id: 'mecanicas', title: 'Mecânicas e Palavras-Chave', icon: Zap },
];

const cardTypes = [
  { title: 'Lendas Maiores', icon: Crown, color: 'text-primary' },
  { title: 'Lendas Menores', icon: Crown, color: 'text-primary/60' },
  { title: 'Personagens', icon: User, color: 'text-blue-500' },
  { title: 'Patrimônios', icon: MapPin, color: 'text-accent' },
  { title: 'Artefatos', icon: Sword, color: 'text-amber-600' },
  { title: 'Eventos', icon: History, color: 'text-purple-500' },
  { title: 'Agouros', icon: AlertTriangle, color: 'text-destructive' },
  { title: 'Cordéis', icon: ScrollText, color: 'text-emerald-500' },
];

export default function ConhecaOJogo() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Coluna Esquerda: Navegação Sticky */}
            <aside className="lg:w-1/4">
              <nav className="sticky top-32 space-y-2">
                <h3 className="font-headline text-2xl mb-6 text-primary">Regras do Cariri</h3>
                {sections.map((section) => (
                  <Link
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-colors group border border-transparent hover:border-primary/20"
                  >
                    <section.icon className="w-5 h-5 text-primary" />
                    <span className="font-sans text-sm font-medium uppercase tracking-wider group-hover:text-primary">
                      {section.title}
                    </span>
                  </Link>
                ))}
              </nav>
            </aside>

            {/* Coluna Direita: Conteúdo Principal */}
            <div className="lg:w-3/4 space-y-24">
              
              {/* Seção 1: Objetivo */}
              <section id="objetivo" className="scroll-mt-32" data-aos="fade-up">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-headline text-4xl md:text-5xl">O Objetivo do Jogo</h2>
                </div>
                <Card className="bg-card border-primary/20 overflow-hidden">
                  <CardContent className="pt-8 space-y-6 font-body text-lg leading-relaxed text-foreground/80">
                    <p>
                      No Cariri Cards, você assume o papel de um Guardião da Cultura. Sua jornada começa com um baralho simples, representando o início de sua caminhada pelo sertão.
                    </p>
                    <div className="bg-primary/5 p-6 rounded-lg border-l-4 border-primary italic">
                      "Os jogadores usam seus recursos iniciais para adquirir cartas cada vez mais fortes da <strong>Romaria</strong> (o mercado central), construindo um motor de economia e combos para dominar a mesa ou cumprir <strong>Profecias</strong> ancestrais."
                    </div>
                    <p>
                      Vence aquele que melhor souber equilibrar a <strong>Fé</strong> e a <strong>Cultura</strong> para trazer as grandes lendas para o seu lado e superar os desafios impostos pelo destino.
                    </p>
                  </CardContent>
                </Card>
              </section>

              {/* Seção 2: O Turno */}
              <section id="turno" className="scroll-mt-32" data-aos="fade-up">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <RotateCcw className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-headline text-4xl md:text-5xl">O Turno do Jogador</h2>
                </div>
                <div className="grid gap-6">
                  {[
                    { step: '01', title: 'Preparação', desc: 'O jogador compra 5 cartas do seu baralho pessoal para formar sua mão do turno.' },
                    { step: '02', title: 'Manifestação', desc: 'Jogar cartas da mão não tem custo de recurso. Baixe cartas para gerar Fé e Cultura instantaneamente.' },
                    { step: '03', title: 'A Romaria', desc: 'Use seus recursos acumulados para comprar novas cartas do mercado central. Elas vão direto para o seu Descarte.' },
                    { step: '04', title: 'Renovação', desc: 'No fim do turno, todas as cartas jogadas e as restantes na mão vão para o descarte. O ciclo recomeça.' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 items-start group">
                      <div className="font-hero-title text-3xl text-primary/40 group-hover:text-primary transition-colors pt-1">
                        {item.step}
                      </div>
                      <div className="flex-grow bg-card p-6 rounded-xl border border-border/50 group-hover:border-primary/30 transition-all shadow-sm">
                        <h4 className="font-headline text-xl mb-2">{item.title}</h4>
                        <p className="font-body text-foreground/70">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Seção 3: Tipos de Cartas */}
              <section id="tipos" className="scroll-mt-32" data-aos="fade-up">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Layers className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-headline text-4xl md:text-5xl">Tipos de Cartas</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {cardTypes.map((type, i) => (
                    <Card key={i} className="bg-card hover:bg-primary/5 transition-all border-border/50 text-center flex flex-col items-center justify-center p-6 gap-3">
                      <type.icon className={`w-8 h-8 ${type.color}`} />
                      <span className="font-sans text-xs uppercase font-bold tracking-tighter">{type.title}</span>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Seção 4: Mecânicas */}
              <section id="mecanicas" className="scroll-mt-32" data-aos="fade-up">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-headline text-4xl md:text-5xl">Mecânicas Principais</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Profecia', desc: 'Condições de vitória alternativas que exigem requisitos específicos em campo.' },
                    { name: 'Bênção', desc: 'Efeitos permanentes que fortalecem outras cartas do seu campo.' },
                    { name: 'Reza', desc: 'Cartas de resposta que podem ser jogadas para mitigar efeitos de Agouros.' },
                  ].map((tech, i) => (
                    <div key={i} className="p-6 bg-card border border-primary/10 rounded-lg">
                      <Badge variant="outline" className="mb-2 border-primary text-primary">{tech.name}</Badge>
                      <p className="font-body text-foreground/80">{tech.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
