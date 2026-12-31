import { useEffect, useRef } from 'react';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
function ease(value: number) {
  const v = clamp(value);
  return v * v * (3 - 2 * v);
}

// The sticky section supplies the timeline. Native scrolling remains in control.
export function useDeckScroll(setSecond: (value:boolean)=>void) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const section = host.querySelector<HTMLElement>('.opening')!;
    const panel = host.querySelector<HTMLElement>('.pin')!;
    const about = host.querySelector<HTMLElement>('.about .stage')!;
    const display = host.querySelector<HTMLElement>('.display')!;
    const ribbon = host.querySelector<HTMLElement>('.frieze')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function paint() {
      frame = 0;
      if (!host) return;
      const viewport = window.innerHeight;
      const bounds = section.getBoundingClientRect();
      const distance = bounds.height - panel.offsetHeight;
      const progress = reduced.matches ? 0 : clamp(-bounds.top / Math.max(1, distance));
      const entrance = (element: HTMLElement) => {
        const box = element.getBoundingClientRect();
        return reduced.matches ? 1 : ease((viewport - box.top) / Math.min(box.height * .92, viewport * .72));
      };
      const deal = entrance(about);
      const reveal = entrance(display);
      const shift = reduced.matches ? 0 : (viewport - ribbon.getBoundingClientRect().top) * -.18;
      const set = (key: string, value: number) => host.style.setProperty('--'+key, value.toFixed(4));
      set('spread', 1 - ease(progress / .36) + ease((progress - .66) / .34));
      for (const offset of [-1,0,1]) {
        const t = progress - .055 * offset;
        set('turn'+(offset+1), ease((t - .13) / .30) + ease((t - .57) / .30));
      }
      set('spin', progress);
      set('deal', deal);
      set('reveal', reveal);
      set('shift', shift);
      const next = progress >= .50;
      if (next !== (host.dataset.second === 'true')) {
        host.dataset.second = String(next);
        setSecond(next);
      }
    }
    function update(){if(!frame)frame=requestAnimationFrame(paint)}
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    reduced.addEventListener('change',update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll',update);
      window.removeEventListener('resize',update);
      reduced.removeEventListener('change',update);
    };
  }, [setSecond]);
  return root;
}
