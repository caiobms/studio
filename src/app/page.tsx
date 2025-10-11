
'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CaririIcon } from '@/components/icons';
import {
  Lightbulb,
  Palette,
  DraftingCompass,
  FlaskConical,
  Rocket,
  Twitter,
  Instagram,
  Facebook,
} from 'lucide-react';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

const artImages = [
  PlaceHolderImages.find((img) => img.id === 'art-style-1'),
  PlaceHolderImages.find((img) => img.id === 'art-style-2'),
  PlaceHolderImages.find((img) => img.id === 'art-style-3'),
].filter(Boolean);

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

const roadmapPhases = [
  { icon: Lightbulb, title: 'Conceito', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { icon: Palette, title: 'Pesquisa', description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { icon: DraftingCompass, title: 'Prototipagem', description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' },
  { icon: FlaskConical, title: 'Testes', description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.' },
  { icon: Rocket, title: 'Lançamento', description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.' },
];

const RoadmapSection = () => {
  const [visiblePhases, setVisiblePhases] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const currentPhaseIndex = 2; // Prototipagem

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
    <section ref={sectionRef} id="roadmap" className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 md:mb-24 text-card-foreground">
          Nosso Roadmap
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
          <div className="relative z-10 w-full h-full p-8 md:p-16">
              <h1 className="font-hero-title leading-none tracking-tight text-white"
                  style={{ fontSize: 'clamp(4rem, 25vw, 18rem)' }}
              >
                <div className="absolute top-24 left-8 md:left-16" data-aos="fade-down" data-aos-delay="100">Cariri</div>
                <div className="absolute bottom-0 right-8 md:right-16" data-aos="fade-up" data-aos-delay="300">Cards</div>
              </h1>
          </div>
        </section>

        {/* Introduction Section */}
        <section id="intro" className="py-16 md:py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <CaririIcon className="w-24 h-24 text-primary mb-4" />
                <h2 className="font-headline text-4xl md:text-5xl text-card-foreground">
                  Sobre o projeto Cariri Cards
                </h2>
              </div>
              <div className="font-body text-lg text-foreground/80 space-y-4">
                <p>
                O Cariri Cards é um jogo de cartas inspirado na rica cultura, história e mitologia do Cariri cearense. O projeto busca transformar elementos da religiosidade popular, das lendas regionais e das expressões artísticas do povo caririense em uma experiência lúdica e educativa, valorizando o patrimônio imaterial do sertão de forma criativa e acessível.
                </p>
                <p>
                Desenvolvido por Caio Bruno e Matheus Pires, sob orientação da professora Sofia Leão, o projeto integra pesquisa, design e cultura, unindo tradição e inovação. O Cariri Cards é mais do que um jogo — é uma celebração da identidade e das memórias que moldam o coração do Nordeste.
                </p>
              </div>
            </div>
          </div>
        </section>

        <RoadmapSection />

        {/* Art Styles Section */}
        <section id="art" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 text-foreground" data-aos="fade-up">
              Estilos de Arte
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
              {artImages.map((image, index) => image && (
                <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg" data-aos="fade-up" data-aos-delay={index * 150}>
                  <div className={cn(
                    "aspect-[3/4] transition-all duration-700 ease-in-out",
                    index === 1 ? 'md:scale-y-90 md:group-hover:scale-y-100' : 'md:scale-y-100 md:group-hover:scale-y-90',
                    'origin-center'
                  )}>
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="transition-all duration-500 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                      <h3 className="font-headline text-2xl text-white mb-2">{`Estilo ${index + 1}`}</h3>
                      <p className="font-body text-sm text-white/80">{image.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Voting Section */}
        <section id="vote" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl mb-4 text-secondary-foreground">
              Vote no seu Estilo Favorito
            </h2>
            <p className="font-body text-lg max-w-2xl mx-auto mb-8 text-secondary-foreground/80">
              Sua opinião é fundamental para definirmos a direção de arte do Cariri Canvas. Participe da nossa votação e ajude a construir este projeto conosco.
            </p>
            <Button asChild size="lg" variant="default" className="font-sans uppercase tracking-wider text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                Vote Aqui
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
