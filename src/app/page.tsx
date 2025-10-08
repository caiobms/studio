
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CaririIcon, LeafIcon } from '@/components/icons';
import {
  Lightbulb,
  Palette,
  DraftingCompass,
  FlaskConical,
  Rocket,
} from 'lucide-react';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
const artImages = [
  PlaceHolderImages.find((img) => img.id === 'art-style-1'),
  PlaceHolderImages.find((img) => img.id === 'art-style-2'),
  PlaceHolderImages.find((img) => img.id === 'art-style-3'),
].filter(Boolean);

const roadmapPhases = [
  { icon: Lightbulb, title: 'Conceito', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { icon: Palette, title: 'Design', description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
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
          }, 300); // Animation delay between phases

          // Disconnect the observer once animation starts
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

  // Positions for each phase along the SVG path (0% to 100%)
  const phasePositions = [0, 25, 50, 75, 100];

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 md:mb-32 text-primary-foreground">
          Nosso Roadmap
        </h2>
        <div className="relative w-full h-48">
          {/* Wavy Line SVG */}
          <svg
            className="absolute top-1/2 left-0 w-full h-auto text-border"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            style={{ transform: 'translateY(-50%)' }}
          >
            <path
              d="M0,30 C200,0 300,60 600,30 S900,0 1200,30"
              fill="none"
              stroke="url(#line-gradient)"
              strokeWidth="2"
            />
            <defs>
              <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--accent))" />
                <stop offset="50%" stopColor="hsl(var(--primary-foreground))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
          </svg>

          {/* Phases mapped along the line */}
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
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
                  )}
                  style={{ left: `${position}%`, transitionDelay: `${index * 200}ms` }}
                >
                  <div
                    className={cn(
                      'flex flex-col items-center w-32 text-center',
                      !isEven && 'flex-col-reverse'
                    )}
                  >
                    {/* Icon and circle */}
                    <div
                      className={cn(
                        'relative z-10 flex items-center justify-center bg-card p-1 rounded-full'
                      )}
                    >
                      <div
                        className={cn(
                          'w-12 h-12 rounded-full flex items-center justify-center bg-background border-2 transition-all duration-300',
                          isCurrent
                            ? 'bg-primary/10 border-primary scale-110 shadow-lg'
                            : 'border-border'
                        )}
                      >
                        <phase.icon className={cn('w-6 h-6', isCurrent ? 'text-primary' : 'text-muted-foreground')} />
                      </div>
                    </div>
                    {/* Phase description and title */}
                    <div className={cn('mt-1', !isEven && 'mb-1')}>
                      <h3 className="font-headline text-md">{phase.title}</h3>
                      <p className="font-body text-xs text-muted-foreground">{phase.description}</p>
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
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center text-center text-foreground overflow-hidden">
          <LeafIcon className="absolute -top-24 -left-48 text-primary opacity-20 w-[600px] h-[600px] transform -rotate-45" />
          <LeafIcon className="absolute -bottom-48 -right-48 text-primary opacity-20 w-[500px] h-[500px] transform rotate-12" />
          <div className="relative z-10 flex flex-col items-center p-4 -mt-16">
            <h1 className="font-headline text-[12rem] md:text-[18rem] lg:text-[22rem] leading-none tracking-tighter text-foreground/90">
              CARIRI
            </h1>
            <div className="overflow-hidden whitespace-nowrap w-full -mt-8 md:-mt-16 text-sm md:text-base">
              <div className="animate-marquee inline-block">
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
              </div>
              <div className="animate-marquee inline-block">
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
                <span className="mx-4 font-body tracking-widest text-foreground/60">Exploring the art and culture</span>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section id="intro" className="py-16 md:py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <CaririIcon className="w-24 h-24 text-primary mb-4" />
                <h2 className="font-headline text-4xl md:text-5xl text-primary-foreground">
                  A Essência do Cariri
                </h2>
              </div>
              <div className="font-body text-lg text-foreground/80 space-y-4">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>
          </div>
        </section>

        <RoadmapSection />

        {/* Art Styles Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 text-primary-foreground">
              Estilos de Arte
            </h2>
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="w-full max-w-4xl mx-auto"
            >
              <CarouselContent>
                {artImages.map((image, index) => image && (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="overflow-hidden border-2 border-primary/20 shadow-lg group relative bg-transparent">
                        <div className="absolute inset-0 border-4 border-card z-10 pointer-events-none" />
                        <CardContent className="p-0 aspect-[3/4] relative">
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={image.imageHint}
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
        </section>

        {/* Voting Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl mb-4 text-secondary-foreground">
              Vote no seu Estilo Favorito
            </h2>
            <p className="font-body text-lg max-w-2xl mx-auto mb-8 text-secondary-foreground/80">
              Sua opinião é fundamental para definirmos a direção de arte do Cariri Cards. Participe da nossa votação e ajude a construir este projeto conosco.
            </p>
            <Button asChild size="lg" variant="primary" className="font-headline text-xl">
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
