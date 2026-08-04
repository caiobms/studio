'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Lightbulb,
  Palette,
  FlaskConical,
  Rocket,
  Download,
  Vote,
  BookOpen,
} from 'lucide-react';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const winningArtImage = PlaceHolderImages.find((img) => img.id === 'art-style-2');
const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

const roadmapPhases = [
  { icon: Lightbulb, title: 'Concepção', description: 'Definição das novas regiões do Ceará.' },
  { icon: Vote, title: 'Votação', description: 'Escolha do estilo artístico pela comunidade.' },
  { icon: Palette, title: 'Design', description: 'Criação das ilustrações e atributos.' },
  { icon: FlaskConical, title: 'Playtests', description: 'Equilíbrio das novas mecânicas.' },
  { icon: Rocket, title: 'Lançamento', description: 'Lançamento da expansão "Cariri é Ceará".' },
];

const RoadmapSection = () => {
  const [visiblePhases, setVisiblePhases] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const currentPhaseIndex = 1; // Votação

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const interval = setInterval(() => {
            setVisiblePhases((prev) => {
              if (prev < roadmapPhases.length) {
                return prev + 1;
              }
              clearInterval(interval);
              return prev;
            });
          }, 300);

          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

  const phasePositions = [5, 25, 50, 75, 95];

  return (
    <section ref={sectionRef} id="roadmap" className="py-16 md:py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 md:mb-24 text-card-foreground">
          Roadmap da Expansão
        </h2>
        <div className="relative w-full h-48 md:h-32">
          <svg
            className="absolute top-1/2 left-0 w-full h-auto text-border"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            style={{ transform: 'translateY(-50%)' }}
          >
            <path
              d="M0,30 C200,5 300,55 600,30 S900,5 1200,30"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="2"
            />
          </svg>

          <div className="relative w-full h-full">
            {roadmapPhases.map((phase, index) => {
              const isEven = index % 2 === 0;
              const isVisible = index < visiblePhases;
              const isCurrent = index === currentPhaseIndex;
              const position = phasePositions[index];

              return (
                <div
                  key={phase.title}
                  className={cn(
                    'absolute transform -translate-x-1/2 transition-all duration-500',
                    isEven ? 'bottom-1/2 mb-4' : 'top-1/2 mt-4',
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  )}
                  style={{ left: `${position}%`, transitionDelay: `${index * 200}ms` }}
                >
                  <div
                    className={cn(
                      'flex flex-col items-center w-32 text-center',
                      !isEven && 'flex-col-reverse'
                    )}
                  >
                    <div
                      className={cn(
                        'relative z-10 flex items-center justify-center bg-card p-1 rounded-full'
                      )}
                    >
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300',
                          isCurrent
                            ? 'bg-primary/10 border-primary scale-110 shadow-lg'
                            : 'border-border'
                        )}
                      >
                        <phase.icon className={cn('w-6 h-6', isCurrent ? 'text-primary' : 'text-foreground/80')} />
                      </div>
                    </div>
                    <div className={cn('mt-2', !isEven && 'mb-2')}>
                      <h3 className="font-sans text-xs uppercase tracking-wider">{phase.title}</h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center text-white overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              quality={100}
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 w-full h-full p-8 md:p-16 flex flex-col justify-end">
            <div className="flex flex-col md:flex-row md:justify-between md:items-end w-full">
              <h1 className="font-hero-title text-6xl sm:text-7xl md:text-9xl lg:text-[12rem] leading-none tracking-tight text-white text-left" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                <span data-aos="fade-down" data-aos-delay="100" className="block">Cariri</span>
                <span data-aos="fade-up" data-aos-delay="300" className="block md:hidden">Cards</span>
              </h1>
              <h1 className="hidden md:block font-hero-title text-6xl sm:text-7xl md:text-9xl lg:text-[12rem] leading-none tracking-tight text-white text-right" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                <span data-aos="fade-up" data-aos-delay="300">Cards</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section id="intro" className="py-16 md:py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="flex flex-col items-center justify-center text-center" data-aos="fade-right">
                <h2 className="font-headline text-4xl md:text-5xl text-card-foreground">
                  Sobre o projeto Cariri Cards
                </h2>
                <div className="mt-8">
                  <Button asChild variant="outline" size="lg" className="font-sans uppercase tracking-widest">
                    <Link href="/conheca-o-jogo">
                      <BookOpen className="mr-2 h-5 w-5" />
                      Conheça o Jogo
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="font-body text-lg text-foreground/80 space-y-4" data-aos="fade-left">
                <p>
                  O Cariri Cards é um jogo de cartas inspirado na rica cultura, história e mitologia do Cariri cearense. Desenvolvido no âmbito da <strong>UFCA</strong> pela <strong>PROCULT</strong>, o projeto foi criado por <strong>Caio Bruno</strong> sob a orientação da professora <strong>Amanda Pino</strong>, buscando transformar elementos da religiosidade popular, das lendas regionais e das expressões artísticas do povo caririense em uma experiência lúdica e educativa.
                </p>
                <p>
                  Agora, estamos dando um passo além. O Cariri Cards está se expandindo para abraçar todo o território cearense, celebrando as conexões e a diversidade do nosso estado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Nova Expansão Section */}
        <section id="expansao" className="py-16 md:py-24 bg-primary/10 border-y border-primary/20">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6" data-aos="zoom-in">
              Em Breve
            </div>
            <h2 className="font-headline text-4xl md:text-6xl text-foreground mb-6" data-aos="fade-up">
              Cariri Cards: Cariri é Ceará
            </h2>
            <p className="font-body text-xl text-foreground/80 max-w-3xl mx-auto mb-10" data-aos="fade-up" data-aos-delay="100">
              Nossa primeira grande expansão! Explore as lendas, personalidades e a cultura vibrante de outras regiões do Ceará. Do Sertão Central ao Litoral, o Cariri Cards agora celebra a identidade de todo o estado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-sans uppercase tracking-widest px-10">
                <a href="https://forms.gle/MEsLmDeGK72SnJZw8" target="_blank" rel="noopener noreferrer">
                  <Vote className="mr-2 h-5 w-5" />
                  Participe da criação da expansão
                </a>
              </Button>
            </div>
          </div>
        </section>

        <RoadmapSection />

        {/* Art Styles Section */}
        <section id="art" className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-4xl md:text-5xl text-center mb-12 text-foreground" data-aos="fade-up">
              Estilo de Arte do Jogo Base
            </h2>
            <div className="flex flex-col items-center" data-aos="fade-up" data-aos-delay="150">
              {winningArtImage && (
                <div className="group relative w-full max-w-md overflow-hidden rounded-lg shadow-lg border-4 border-primary/20">
                  <div className="aspect-[3/4] overflow-hidden">
                    <Image
                      src={winningArtImage.imageUrl}
                      alt="Estilo Vencedor"
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                      data-ai-hint="woodcut print art"
                    />
                  </div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              )}
              <div className="mt-6 text-center">
                <h3 className="font-headline text-2xl text-foreground">Xilogravura Moderna</h3>
                <p className="font-body text-lg text-foreground/80">O estilo favorito da comunidade com 50% dos votos.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section id="download" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl text-foreground mb-6" data-aos="fade-up">
              Jogue o Original
            </h2>
            <p className="font-body text-lg text-foreground/80 max-w-2xl mx-auto mb-8" data-aos="fade-up" data-aos-delay="100">
              Enquanto aguarda a nova expansão, você já pode baixar a versão completa do jogo base. Imprima, junte os amigos e mergulhe na cultura do Cariri.
            </p>
            <div data-aos="fade-up" data-aos-delay="200">
              <Button asChild size="lg" className="font-sans uppercase tracking-wider text-lg">
                <a href="https://drive.google.com/drive/folders/18SSBW8kDq_4XODJhEUULfNVXD2Km_-Aq?usp=sharing" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-5 w-5" />
                  Baixar PDF (Base)
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
