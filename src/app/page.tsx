'use client';

import { useRef, useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, X, Play, Pause } from 'lucide-react';
import './home.css';
import Roadmap from './roadmap';
import { useDeckScroll } from './use-deck-scroll';

import { Mast,Foot,Drive } from './common';
const cards = [
  [1,'Lampião, o Rei do Cangaço','Lenda Maior'],
  [35,'Bode Ioiô','Personagem'],
  [38,'Poesia com Rapadura','Cordel'],
  [2,'Maria Bonita, a Rainha','Lenda Maior'],
  [57,'Greve dos Jangadeiros','Agouro'],
  [4,'Dragão do Mar','Lenda Maior'],
  [37,'As Pelejas de Cego Aderaldo','Cordel'],
  [6,'Cego Aderaldo','Lenda Maior'],
  [58,'Seca do Três Setes','Agouro'],
  [5,'Preta Tia Simoa','Lenda Maior'],
  [7,'Renato Aragão','Lenda Maior'],
  [3,'José de Alencar','Lenda Maior'],
  [9,'Rodolfo Teófilo','Lenda Maior'],
  [10,'Jovita Feitosa','Lenda Maior'],
  [11,'Antônio Conselheiro','Lenda Maior'],
  [8,'Cacique Pequena','Lenda Maior'],
  [48,'Pico Alto','Patrimônio'],
] as const;
const wrap = (i:number) => (i + cards.length) % cards.length;
const number = (n:number) => String(n).padStart(2,'0');
function Sun() {
  return <svg viewBox="-50 -50 100 100" width="44" height="44" fill="currentColor" aria-hidden>
    {Array.from({length:20},(_,i)=><path key={i} transform={'rotate('+i*18+')'} d={i%2?'M-3 -28L0 -41L3 -28Z':'M-4 -28L0 -50L4 -28Z'}/>)}
    <circle r="25"/><path d="M-17 1 Q-10 -5 -4 1 M4 1 Q11 -5 17 1 M-8 10 Q0 16 8 10" stroke="var(--paper)" fill="none" strokeWidth="3"/>
  </svg>
}
function BaseCards(){
  return <div className="fan">{[16,4,1].map((id,i)=>
    <div key={id}><img width="750" height="1050" src={'/cariri/base'+id+'.webp'}
      alt={['Irmãos Aniceto','Padre Cícero','Rachel de Queiroz'][i]} loading="lazy"/></div>
  )}</div>
}

export default function Home(){
  const [active,select]=useState(0);
  const [paused,pause]=useState(false);
  const {root,motion,setMotion,visible}=useDeckScroll();
  const dialog=useRef<HTMLDialogElement>(null);
  const touch=useRef(0);
  const swiped=useRef(false);
  const playing=motion && !paused;
  useEffect(()=>{
    if(!playing || !visible) return;
    const timer=window.setInterval(()=>select(i=>wrap(i+1)),4500);
    return ()=>window.clearInterval(timer);
  },[playing,visible]);
  function move(step:number){pause(true);select(i=>wrap(i+step))}
  function open(i:number){pause(true);select(i);dialog.current?.showModal()}
  return <div ref={root} id="inicio" className={motion?'cc motion':'cc'}>
    <section className="horto" aria-labelledby="game-title">
      <img className="landscape" src="/cariri/padre-cicero.jpg" width="984" height="554"
        alt="Estátua do Padre Cícero na Colina do Horto, em Juazeiro do Norte" fetchPriority="high"/>
      <Mast home/>
      <button className="motion-switch" onClick={()=>setMotion(!motion)} aria-label={motion?"Desativar animações":"Ativar animações"}>{motion?<Pause size={16}/>:<Play size={16}/>} Animações</button>
      <h1 id="game-title" className="wrap"><span>Cariri</span> <span>Cards</span></h1>
      <a className="discover" href="#novidade" aria-label="Conhecer a expansão Cariri é Ceará!"><ArrowDown/></a>
    </section>
    <main id="novidade">

    <section className="hero wrap" id="expansao">
      <div className="pitch">
        <div className="eyebrow"><span>✦</span> Primeira expansão</div>
        <h2 className="expansion-title">Cariri é<br/><em>Ceará!</em></h2>
        <p>Do Cariri ao litoral, reúna as lendas, os lugares e as histórias do Ceará em um só baralho.</p>
        <a href="/expansao" className="action">Regras da expansão <ArrowUpRight size={20}/></a>
      </div>
      <div className="feature">
        <div className="stage">
          <svg className="rays" viewBox="-300 -300 600 600" fill="currentColor" aria-hidden>
            {Array.from({length:76},(_,i)=><path key={i} transform={'rotate('+(360*i/76)+')'} d={'M-6 -148 L0 -'+(i%2?252:290)+' L6 -148Z'}/>)}<circle r="200"/>
          </svg>
          <div className="wheel" onTouchStart={e=>{touch.current=e.touches[0].clientX;swiped.current=false}}
            onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>44){swiped.current=true;move(dx<0?1:-1)}}}>
            {[-2,-1,0,1,2].map(position=>{
              const index=wrap(active+position);
              const [id,name]=cards[index];
              return <button key={id} data-pos={position} disabled={Math.abs(position)>1}
                aria-label={position===0?'Ampliar '+name:'Mostrar '+name}
                onClick={e=>{if(swiped.current && e.detail){swiped.current=false;return}position===0?open(index):move(position)}}>
                <span className="flip">
                  <img src={'/cariri/'+id+'.webp'} alt={name} width="750" height="1050"/>
                  <img className="reverse" src="/cariri/verso.webp" alt=""/>
                </span>
              </button>
            })}
          </div>
          <span className="flare one">✦</span><span className="flare two">✦</span><span className="flare three">✦</span>
        </div>
        <div className="deck-nav controls">
          <button aria-label="Carta anterior" onClick={()=>move(-1)}><ArrowLeft/></button>
          <div aria-live={playing?'off':'polite'}><div key={active} className="caption">
            <small>{cards[active][2]} · {number(active+1)} / {cards.length}</small>
            <button onClick={()=>open(active)}>{cards[active][1]}</button>
          </div></div>
          <button aria-label="Próxima carta" onClick={()=>move(1)}><ArrowRight/></button>
          <button aria-label={playing?'Pausar cartas':'Reproduzir cartas'} onClick={()=>{setMotion(true);pause(playing)}}>{playing?<Pause size={18}/>:<Play size={18}/>}</button>
        </div>
      </div>
    </section>
    <div className="frieze" aria-hidden>{['Cultura','Fé','Literatura','Humor','Resistência','Arte','Natureza','Memória','Cultura','Fé'].map((w,i)=><span key={i}>{w}</span>)}</div>
    <Roadmap/><section className="wrap split about" id="intro"><div className="words">
      <div className="eyebrow">✦ &nbsp; O projeto</div><h2>Da Romaria<br/>à sua mão</h2>
      <p>Em Cariri Cards, você joga cartas para ganhar Fé e Cultura. Use esses recursos para adquirir cartas da Romaria e construir seu baralho ao longo da partida.</p>
      <p>O jogo nasceu na Pró-Reitoria de Cultura da UFCA, criado por Caio Bruno com orientação da professora Amanda Pino.</p>
      <a className="textlink" href="/conheca-o-jogo">Conheça as regras <ArrowUpRight/></a>
    </div><div className="stage"><BaseCards/></div></section>
    <section id="download"><div className="wrap"><Sun/><h2>Leve o jogo base<br/>para a mesa</h2>
      <p>Abra a pasta do jogo base no Google Drive, baixe os arquivos e imprima para jogar.</p><Drive/></div></section>
    </main>
    <Foot/>
    <dialog ref={dialog} aria-label="Carta ampliada" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>
      <button className="close" aria-label="Fechar" onClick={()=>dialog.current?.close()}><X/></button>
      <img src={'/cariri/'+cards[active][0]+'.webp'} alt={cards[active][1]}/>
      <div className="controls"><button aria-label="Anterior" onClick={()=>move(-1)}><ArrowLeft/></button>{number(active+1)} / {cards.length}<button aria-label="Próxima" onClick={()=>move(1)}><ArrowRight/></button></div>
    </dialog>
  </div>
}
