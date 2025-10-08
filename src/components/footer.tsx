import Link from 'next/link';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import { CaririIcon } from '@/components/icons';
import { Separator } from './ui/separator';

export default function Footer() {
  return (
    <footer className="bg-secondary/20 border-t border-border/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <CaririIcon className="w-6 h-6" />
            <span className="font-headline text-lg font-medium">Cariri Canvas</span>
          </Link>
          <div className="flex items-center space-x-4">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
              <span className="sr-only">Twitter</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>
        <Separator className="my-6" />
        <div className="text-center text-sm text-muted-foreground font-body">
          <p>&copy; {new Date().getFullYear()} Cariri Canvas. Todos os direitos reservados.</p>
          <p>
            Design inspirado na cultura do Cariri. Contato: <a href="mailto:contato@cariricanvas.com" className="underline hover:text-primary">contato@cariricanvas.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
