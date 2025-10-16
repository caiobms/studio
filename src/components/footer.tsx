import Link from 'next/link';
import { CaririIcon } from '@/components/icons';
import { Separator } from './ui/separator';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 font-body">
      <div className="container mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Coluna 1: Logo e Missão */}
          <div className="flex flex-col items-center md:items-start md:border-r border-border/50 md:pr-8">
            <Link href="/" className="flex items-center text-foreground hover:text-primary transition-colors mb-4">
              <span className="font-headline text-2xl font-medium">Cariri Cards</span>
            </Link>
            
          </div>

          {/* Coluna 2: Navegação */}
          <div className="flex flex-col items-center md:border-r border-border/50">
            <h3 className="font-sans uppercase text-sm tracking-wider text-foreground mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#intro" className="text-foreground/80 hover:text-primary transition-colors">Sobre</a></li>
              <li><a href="#roadmap" className="text-foreground/80 hover:text-primary transition-colors">Roadmap</a></li>
              <li><a href="#art" className="text-foreground/80 hover:text-primary transition-colors">Estilos de Arte</a></li>
              <li><a href="#vote" className="text-foreground/80 hover:text-primary transition-colors">Votação</a></li>
            </ul>
          </div>

          {/* Coluna 3: Contato */}
          <div className="flex flex-col items-center md:items-end md:pl-8">
             <h3 className="font-sans uppercase text-sm tracking-wider text-foreground mb-4">Contato</h3>
            <div className="text-sm text-foreground/70 space-y-1">
              <p>
                <a href="mailto:caio.bruno@aluno.ufca.edu.br" className="underline hover:text-primary">caio.bruno@aluno.ufca.edu.br</a>
              </p>
              <p>
                <a href="mailto:matheus.pires@aluno.ufca.edu.br" className="underline hover:text-primary">matheus.pires@aluno.ufca.edu.br</a>
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <div className="text-center text-xs text-foreground/60">
          <p>&copy; {new Date().getFullYear()} PROCULT - UFCA</p>
        </div>
      </div>
    </footer>
  );
}
