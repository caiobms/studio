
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
  const phasePositions = [5, 25, 50, 75, 95];

  return (
    <section ref={sectionRef} id="roadmap" className="py-16 md:py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 md:mb-24 text-primary-foreground">
          Nosso Roadmap
        </h2>
        <div className="relative w-full h-48 md:h-32">
          {/* Wavy Line SVG */}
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
                    isEven ? 'bottom-1/2 mb-6' : 'top-1/2 mt-6',
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  )}
                  style={{ left: `${position}%`, transitionDelay: `${index * 200}ms` }}
                >
                  <div
                    className={cn(
                      'flex flex-col items-center w-36 text-center',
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
                          'w-10 h-10 rounded-full flex items-center justify-center bg-background border-2 transition-all duration-300',
                          isCurrent
                            ? 'bg-primary/10 border-primary scale-110 shadow-lg'
                            : 'border-border'
                        )}
                      >
                        <phase.icon className={cn('w-5 h-5', isCurrent ? 'text-primary' : 'text-muted-foreground')} />
                      </div>
                    </div>
                    {/* Phase description and title */}
                    <div className={cn('mt-2', !isEven && 'mb-2')}>
                      <h3 className="font-headline text-sm leading-tight">{phase.title}</h3>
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
        <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center text-foreground overflow-hidden">
           <div className="absolute inset-0 opacity-15">
            <LeafIcon className="absolute -top-32 -left-64 text-primary w-[500px] h-[500px] transform -rotate-45" />
            <LeafIcon className="absolute -bottom-48 -right-64 text-primary w-[450px] h-[450px] transform rotate-12" />
            <CaririIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/20 w-[800px] h-[800px]"/>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4">
              <h1 className="font-headline text-[8rem] md:text-[14rem] lg:text-[16rem] leading-none tracking-tighter text-center">
                <div className="flex justify-center items-center -space-x-4 md:-space-x-8">
                  <span className="block" data-aos="fade-up" data-aos-delay="100">C</span>
                  <span className="block" data-aos="fade-up" data-aos-delay="200">A</span>
                  <span className="block" data-aos="fade-up" data-aos-delay="300">R</span>
                  <span className="block" data-aos="fade-up" data-aos-delay="400">I</span>
                  <span className="block" data-aos="fade-up" data-aos-delay="500">R</span>
                  <span className="block" data-aos="fade-up" data-aos-delay="600">I</span>
                </div>
                <div className="flex justify-center items-center mt-[-3rem] md:mt-[-6rem] lg:mt-[-7rem]">
                   <span className="block" data-aos="fade-up" data-aos-delay="700">CANVAS</span>
                </div>
              </h1>
              <p className="font-body text-base md:text-lg text-foreground/80 max-w-xs text-center absolute bottom-[10%] left-[10%] md:bottom-[15%] md:left-[15%]" data-aos="fade-right" data-aos-delay="1000">
                Exploring the art and culture of Brazil's heartland.
              </p>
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
        <section id="art" className="py-16 md:py-24 bg-background">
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
        <section id="vote" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl mb-4 text-secondary-foreground">
              Vote no seu Estilo Favorito
            </h2>
            <p className="font-body text-lg max-w-2xl mx-auto mb-8 text-secondary-foreground/80">
              Sua opinião é fundamental para definirmos a direção de arte do Cariri Canvas. Participe da nossa votação e ajude a construir este projeto conosco.
            </p>
            <Button asChild size="lg" variant="default" className="font-headline text-xl">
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
