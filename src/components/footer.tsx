import Link from 'next/link';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import { CaririIcon } from '@/components/icons';
import { Separator } from './ui/separator';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 font-body">
      <div className="container mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Coluna 1: Logo e Missão */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors mb-4">
              <CaririIcon className="w-8 h-8 text-primary" />
              <span className="font-headline text-2xl font-medium">Cariri Canvas</span>
            </Link>
            <p className="text-sm text-foreground/70 max-w-xs">
              Celebrando a rica tapeçaria cultural e artística do Cariri através da arte digital e da colaboração.
            </p>
          </div>

          {/* Coluna 2: Navegação e Social */}
          <div className="flex flex-col items-center">
            <h3 className="font-headline text-lg text-foreground mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#intro" className="text-foreground/80 hover:text-primary transition-colors">A Essência</a></li>
              <li><a href="#roadmap" className="text-foreground/80 hover:text-primary transition-colors">Roadmap</a></li>
              <li><a href="#art" className="text-foreground/80 hover:text-primary transition-colors">Estilos de Arte</a></li>
              <li><a href="#vote" className="text-foreground/80 hover:text-primary transition-colors">Votação</a></li>
            </ul>
          </div>

          {/* Coluna 3: Conecte-se */}
          <div className="flex flex-col items-center md:items-end">
             <h3 className="font-headline text-lg text-foreground mb-4">Conecte-se</h3>
            <div className="flex items-center space-x-5 mb-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-primary transition-transform hover:scale-110">
                <Twitter className="w-6 h-6" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-primary transition-transform hover:scale-110">
                <Instagram className="w-6 h-6" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-primary transition-transform hover:scale-110">
                <Facebook className="w-6 h-6" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
            <p className="text-sm text-foreground/70">
              <a href="mailto:contato@cariricanvas.com" className="underline hover:text-primary">contato@cariricanvas.com</a>
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <div className="text-center text-xs text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Cariri Canvas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
