
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { name: 'Intro', href: '#intro' },
  { name: 'Roadmap', href: '#roadmap' },
  { name: 'Arte', href: '#art' },
  { name: 'Votação', href: '#vote' },
];

const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
        isScrolled ? 'bg-foreground shadow-md' : 'bg-transparent'
      )}
      data-aos="fade-in"
      data-aos-duration="1000"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          <Link
            href="/"
            className={cn(
                'flex items-center gap-2 transition-colors z-10',
                isScrolled ? 'text-background' : 'text-foreground'
            )}
          >
            {logoImage && (
              <Image
                src={logoImage.imageUrl}
                alt={logoImage.description}
                width={40}
                height={40}
                className="rounded-full"
                data-ai-hint={logoImage.imageHint}
              />
            )}
            <span className="font-headline text-lg">Cariri Cards</span>
          </Link>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-2">
              {navItems.map((item, index) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                        'relative px-3 py-2 font-sans text-xs uppercase tracking-widest transition-colors group',
                        isScrolled ? 'text-background/80 hover:text-background' : 'text-foreground/80 hover:text-foreground'
                    )}
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 ease-out group-hover:w-full"></span>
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
