'use client';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Book, Shield, Swords, Users } from 'lucide-react';

const cardExample = PlaceHolderImages.find(img => img.id === 'art-style-2');

export default function ConhecaOJogo() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-5xl md:text-7xl mb-6" data-aos="fade-down">
              Conheça o Jogo
            </h1>
            <p className="font-body text-xl max-w-3xl mx-auto text-foreground/80" data-aos="fade-up">
              Aprenda as regras fundamentais e descubra os segredos por trás das cartas do Cariri Cards.
            </p>
          </div>
        </section>

        {/* Regras Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-4xl text-center mb-12">Regras Básicas</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, title: 'Jogadores', desc: 'Para 2 a 4 jogadores, cada um com seu deck ou compartilhado.' },
                { icon: Book, title: 'Objetivo', desc: 'Vencer rodadas coletando pontos de cultura e sabedoria.' },
                { icon: Swords, title: 'Confronto', desc: 'Use atributos de força mística e história para superar oponentes.' },
                { icon: Shield, title: 'Defesa', desc: 'Cartas de Benção e Reza podem proteger seu campo de jogo.' },
              ].map((item, i) => (
                <Card key={i} className="bg-card border-primary/20" data-aos="zoom-in" data-aos-delay={i * 100}>
                  <CardHeader className="flex flex-col items-center">
                    <item.icon className="h-12 w-12 text-primary mb-4" />
                    <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center font-body text-foreground/70">
                    {item.desc}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Anatomia da Carta */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h2 className="font-headline text-4xl mb-6">Anatomia de uma Carta</h2>
                <div className="space-y-6 font-body text-lg text-foreground/80">
                  <p>Cada carta no Cariri Cards é uma obra de arte que carrega informações cruciais para o jogo:</p>
                  <ul className="list-disc pl-6 space-y-3">
                    <li><strong>Nome da Entidade/Lugar:</strong> No topo da carta.</li>
                    <li><strong>Ilustração:</strong> Estilo xilogravura representando a alma do Cariri.</li>
                    <li><strong>Atributos:</strong> Valores numéricos para mística, força e história.</li>
                    <li><strong>Texto de Sabor:</strong> Uma breve curiosidade ou citação cultural.</li>
                  </ul>
                </div>
              </div>
              <div className="flex justify-center" data-aos="fade-left">
                {cardExample && (
                  <div className="relative w-full max-w-xs aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border-4 border-primary">
                    <Image
                      src={cardExample.imageUrl}
                      alt="Exemplo de Carta"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                      <h3 className="font-headline text-2xl">Mestre da Cultura</h3>
                      <p className="text-xs font-sans uppercase tracking-widest mt-2">Atributos: 8 | 9 | 10</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
