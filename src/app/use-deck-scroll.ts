import { useEffect, useRef, useState } from 'react';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function useDeckScroll() {
  const root = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotion(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const host = root.current!;
    const stage = host.querySelector<HTMLElement>('.feature .stage')!;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= .55);
    }, {threshold: [0, .55]});
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!motion) return;
    const host = root.current!;
    const hero = host.querySelector<HTMLElement>('.horto')!;
    const deck = host.querySelector<HTMLElement>('.feature .stage')!;
    const base = host.querySelector<HTMLElement>('.about .stage')!;
    const strip = host.querySelector<HTMLElement>('.frieze')!;
    let frame = 0;
    function render() {
      frame = 0;
      const h = innerHeight;
      const cover = hero.getBoundingClientRect();
      const bounds = deck.getBoundingClientRect();
      const project = base.getBoundingClientRect();
      const top = strip.getBoundingClientRect().top;
      const entry = (box: DOMRect) => clamp((h - box.top) / Math.min(h * .69, box.height * .94));
      hero.style.setProperty('--scroll', String(clamp(-cover.top / cover.height)));
      deck.style.setProperty('--deal', String(entry(bounds)));
      base.style.setProperty('--deal', String(entry(project)));
      strip.style.setProperty('--shift', (top / h - .5) * 320 + 'px');
    }
    const update = () => { if (!frame) frame = requestAnimationFrame(render); };
    const animations: Animation[] = [];
    const reveal = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        const stagger = Array.from(target.parentElement!.children).indexOf(target);
        animations.push(target.animate([
          { opacity: 0, transform: 'translateY(44px)', clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' }
        ], {duration: 820, delay: 85 * stagger, fill: 'backwards', easing: 'cubic-bezier(.18,.78,.22,1)'}));
      }
    }, {rootMargin:'0px 0px -3% 0px'});
    host.querySelectorAll('.pitch > *, #roadmap li, .about .words > *, #download .wrap > *').forEach(el => reveal.observe(el));
    render();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      reveal.disconnect();
      animations.forEach(animation => animation.cancel());
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [motion]);

  return { root, motion, setMotion, visible };
}
