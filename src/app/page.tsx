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
import { Separator } from '@/components/ui/separator';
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

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center text-center text-primary-foreground overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover z-0"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="relative z-20 flex flex-col items-center p-4">
            <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl drop-shadow-lg">
              Cariri Cards
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <Button asChild size="lg" className="mt-8 font-headline text-xl">
              <Link href="#intro">Saiba Mais</Link>
            </Button>
          </div>
        </section>

        {/* Introduction Section */}
        <section id="intro" className="py-16 md:py-24" style={{
          backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}>
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <CaririIcon className="w-24 h-24 text-primary mb-4" />
                <h2 className="font-headline text-4xl md:text-5xl text-primary">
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

        {/* Roadmap Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 text-primary">
              Nosso Roadmap
            </h2>
            <div className="relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2" />
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {roadmapPhases.map((phase, index) => (
                  <div key={phase.title} className="flex flex-col items-center text-center relative md:pt-10">
                    <div className="hidden md:block absolute top-1/2 left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 border-4 border-card z-10"></div>
                    <div className="bg-secondary p-4 rounded-full mb-4 ring-4 ring-secondary/50">
                      <phase.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-headline text-xl mb-2">{phase.title}</h3>
                    <p className="font-body text-sm text-muted-foreground">{phase.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Art Styles Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-4xl md:text-5xl text-center mb-16 text-primary">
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
                      <Card className="overflow-hidden border-4 border-primary/20 shadow-lg group relative">
                        <div className="absolute inset-0 border-8 border-background z-10 pointer-events-none" />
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
        <section className="py-16 md:py-24 bg-accent text-accent-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl mb-4">
              Vote no seu Estilo Favorito
            </h2>
            <p className="font-body text-lg max-w-2xl mx-auto mb-8">
              Sua opinião é fundamental para definirmos a direção de arte do Cariri Cards. Participe da nossa votação e ajude a construir este projeto conosco.
            </p>
            <Button asChild size="lg" variant="secondary" className="font-headline text-xl">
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
