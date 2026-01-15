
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
  { name: 'Download', href: '#download' },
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
                'flex items-center gap-2 transition-colors z-10'
            )}
          >
             <span className={cn('font-sans font-bold text-lg tracking-wider', isScrolled ? 'text-background' : 'text-white')}>CARIRI CARDS</span>
          </Link>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-2">
              {navItems.map((item, index) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                        'relative px-3 py-2 font-code text-xs uppercase tracking-widest transition-colors group',
                        isScrolled ? 'text-background/80 hover:text-background' : 'text-white/80 hover:text-white'
                    )}
                  >
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">[</span>
                    {item.name}
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">]</span>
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
