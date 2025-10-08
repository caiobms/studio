
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { CaririIcon } from '@/components/icons';

const navItems = [
  { name: 'Intro', href: '#intro' },
  { name: 'Roadmap', href: '#roadmap' },
  { name: 'Arte', href: '#art' },
  { name: 'Votação', href: '#vote' },
];

export default function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 20) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
        hasScrolled ? 'bg-background/80 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="flex items-center gap-2 text-primary-foreground hover:text-primary transition-colors z-10" data-aos="fade-down">
            <CaririIcon className="w-8 h-8" />
            <span className="font-headline text-lg">Cariri Canvas</span>
          </Link>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-2">
              {navItems.map((item, index) => (
                <li key={item.name} data-aos="fade-down" data-aos-delay={150 * (index + 1)}>
                  <Link
                    href={item.href}
                    className="relative px-3 py-2 font-body text-xs uppercase tracking-widest text-foreground/80 transition-colors hover:text-foreground group"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 ease-out"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
           <div className="w-8 z-10 md:hidden" />
        </div>
      </div>
    </header>
  );
}
