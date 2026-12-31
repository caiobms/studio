'use client';

import {useEffect, useRef, useState} from 'react';
import {Plus, Search} from 'lucide-react';

const chapters = {
  base: [['preparo','Preparação'],['turno','Turno'],['carta','Anatomia'],['tipos','Tipos'],['termos','Palavras-chave'],['vitoria','Vitória']],
  extra: [['combinar','Preparação'],['rima','Rima'],['efeitos','Efeitos'],['combinacoes','Combinações']]
};

export function GuideIndex({edition}:{edition:keyof typeof chapters}) {
  const bar = useRef<HTMLDivElement>(null);
  const links = chapters[edition];
  useEffect(()=>{
    const index = bar.current!;
    const page = index.closest('main')!;
    const sections = links.map(([id])=>document.getElementById(id)!);
    const anchors = index.querySelectorAll('a');
    const rail = index.firstElementChild!;
    const pair = page.querySelector<HTMLElement>('.pair')!;
    let current = -1, frame = 0;
    function render(){
      frame=0;
      const y=index.getBoundingClientRect().bottom + 50;
      const tops=sections.map(el=>el.getBoundingClientRect().top);
      const end=page.getBoundingClientRect().bottom;
      const active=end<=innerHeight+5 ? links.length-1 : Math.max(0,tops.filter(t=>t<=y).length-1);
      const intro=pair.getBoundingClientRect();
      pair.style.setProperty('--offset',String(Math.min(1,Math.max(0,-intro.top/intro.height))));
      index.style.setProperty('--read',String(Math.min(1,Math.max(0,(innerHeight-tops[0])/(end-tops[0])))));
      if(current===active) return;
      current=active;
      anchors.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
      const target=anchors[current];
      rail.scrollTo({left:target.offsetLeft-(rail.clientWidth-target.offsetWidth)/2,behavior:'smooth'});
    }
    function update(){if(!frame) frame=requestAnimationFrame(render)}
    const observer = new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting) continue;
        observer.unobserve(target);
        const deal=target.matches('.tableau img,.samples button');
        const idx=Array.from(target.parentElement!.children).indexOf(target);
        target.animate([
          {opacity:0,transform:deal?'perspective(900px) translateY(65px) rotateY(78deg) rotateZ(-10deg)':'translateY(32px)'},
          {opacity:1,transform:'none'}
        ],{duration:deal?850:660,delay:idx*(deal?85:55),fill:'backwards',easing:'cubic-bezier(.18,.8,.24,1)'});
      }
    },{rootMargin:'0px 0px -3% 0px'});
    page.querySelectorAll('.chapter h2,.instructions>div,.tableau img,.samples button,.sold').forEach(el=>observer.observe(el));
    const resize=new ResizeObserver(update);
    resize.observe(page);
    render();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    return ()=>{
      observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);
      window.removeEventListener('scroll',update);window.removeEventListener('resize',update);
    };
  },[links]);
  return <div ref={bar} className="guidebar" role="navigation" aria-label="Capítulos">
    <div className="wrap">{links.map(([id,label],i)=><a key={id} href={'#'+id}><small>0{i+1}</small>{label}</a>)}</div>
  </div>;
}

const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export function Glossary({entries}:{entries:readonly (readonly string[])[]}){
  const [query,setQuery]=useState('');
  const matches=entries.filter(row=>normalize(row.join(' ')).includes(normalize(query.trim())));
  return <>
    <label className="lookup"><Search aria-hidden/><input type="search" placeholder="Buscar nas regras" aria-label="Buscar nas regras" value={query} onChange={e=>setQuery(e.target.value)}/><small>{matches.length} / {entries.length}</small></label>
    {matches.map(([title,desc,examples])=><details key={title}>
      <summary>{title}<Plus/></summary><p>{desc}</p>
      {examples&&<p><strong>Cartas</strong> · {examples}</p>}
    </details>)}
    {!matches.length&&<p role="status">Nenhum resultado. Tente outra palavra ou limpe a busca.</p>}
  </>;
}
