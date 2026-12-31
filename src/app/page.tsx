'use client';

import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, X, Maximize2 } from 'lucide-react';
import './home.css';
import Roadmap from './roadmap';
import { useDeckScroll } from './use-deck-scroll';

import { Mast,Foot,Drive } from './common';
const legends = ['Lampião, o Rei do Cangaço','Maria Bonita, a Rainha','José de Alencar','Dragão do Mar','Preta Tia Simoa','Cego Aderaldo','Renato Aragão','Cacique Pequena','Rodolfo Teófilo','Jovita Feitosa','Antônio Conselheiro'];
const number = (n:number) => String(n).padStart(2,'0');
function Sun() {
  return <svg viewBox="-50 -50 100 100" width="44" height="44" fill="currentColor" aria-hidden>
    {Array.from({length:20},(_,i)=><path key={i} transform={'rotate('+i*18+')'} d={i%2?'M-3 -28L0 -41L3 -28Z':'M-4 -28L0 -50L4 -28Z'}/>)}
    <circle r="25"/><path d="M-17 1 Q-10 -5 -4 1 M4 1 Q11 -5 17 1 M-8 10 Q0 16 8 10" stroke="var(--paper)" fill="none" strokeWidth="3"/>
  </svg>
}
function Fan({ids,open}:{ids:number[],open?:(i:number)=>void}){
  return <div className="fan">{ids.map((id,i)=>{
    const pic=<img width="750" height="1050" src={'/cariri/'+(open?'':'base')+id+'.webp'} alt={open?legends[id-1]:['Irmãos Aniceto','Padre Cícero','Rachel de Queiroz'][i]} loading={open?'eager':'lazy'}/>;
    return open?<button key={i} aria-label={'Ampliar '+legends[id-1]} onClick={()=>open(id-1)}><span className="turner">{pic}<img className="reverse" width="750" height="1050" src="/cariri/verso.webp" alt=""/></span></button>:<div key={id}>{pic}</div>
  })}</div>
}
export default function Home(){
  const [active,select]=useState(0);
  const [second,setSecond]=useState(false);
  const root=useDeckScroll(setSecond);
  const dialog=useRef<HTMLDialogElement>(null);
  const move=(n:number)=>select(v=>(v+n+legends.length)%legends.length);
  const open=(i:number)=>{select(i);dialog.current?.showModal()};
  return <div ref={root} id="inicio" className="cc">
    <section className="horto" aria-labelledby="game-title">
      <img className="landscape" src="/cariri/padre-cicero.jpg" width="984" height="554"
        alt="Estátua do Padre Cícero na Colina do Horto, em Juazeiro do Norte" fetchPriority="high"/>
      <Mast home/>
      <h1 id="game-title" className="wrap"><span>Cariri</span> <span>Cards</span></h1>
      <a className="discover" href="#novidade" aria-label="Conhecer a expansão Cariri é Ceará!"><ArrowDown/></a>
    </section>
    <main><div className="opening" id="novidade"><div className="pin">

    <section className="hero wrap">
      <div className="pitch">
        <div className="eyebrow"><span>✦</span> Primeira expansão</div>
        <h2 className="expansion-title">Cariri é<br/><em>Ceará!</em></h2>
        <p>Do Cariri ao litoral, reúna as lendas, os lugares e as histórias do Ceará em um só baralho.</p>
        <a href="#expansao" className="action">Explorar a expansão <ArrowDown size={20}/></a>
      </div>
      <div className="feature">
        <div className="stage">
          <svg className="rays" viewBox="-300 -300 600 600" fill="currentColor" aria-hidden>
            {Array.from({length:76},(_,i)=><path key={i} transform={'rotate('+(360*i/76)+')'} d={'M-6 -148 L0 -'+(i%2?252:290)+' L6 -148Z'}/>)}<circle r="200"/>
          </svg>
          <Fan ids={second?[4,2,11]:[8,1,5]} open={open}/>
          <span className="flare one">✦</span><span className="flare two">✦</span><span className="flare three">✦</span>
        </div>
      </div>
    </section>
    <div className="frieze" aria-hidden>{['Cultura','Fé','Literatura','Humor','Resistência','Arte','Natureza','Memória','Cultura','Fé'].map((w,i)=><span key={i}>{w}</span>)}</div>
    </div></div><section id="expansao" className="gallery"><div className="wrap split">
      <div className="display">
        <button onClick={()=>open(active)} aria-label="Ampliar carta" className="zoom"><img key={active} src={'/cariri/'+(active+1)+'.webp'} alt={legends[active]} width="750" height="1050"/><Maximize2/></button>
      </div>
      <div className="words">
        <div className="eyebrow">✦ &nbsp; Cariri é Ceará!</div>
        <h2>Lendas maiores</h2>
        <p>Entre as 62 cartas diferentes da expansão, 11 têm uma ilustração que ocupa a carta inteira. Escolha uma lenda para ler seu efeito e descobrir como ela entra na partida.</p>
        <div className="selection" aria-live="polite">{legends[active]}</div>
        <div className="controls"><button aria-label="Carta anterior" onClick={()=>move(-1)}><ArrowLeft/></button><b>{number(active+1)} / 11</b><button aria-label="Próxima carta" onClick={()=>move(1)}><ArrowRight/></button></div>
      </div>
    </div></section>
    <Roadmap/><section className="wrap split about" id="intro"><div className="words">
      <div className="eyebrow">✦ &nbsp; O projeto</div><h2>Da Romaria<br/>à sua mão</h2>
      <p>Em Cariri Cards, você joga cartas para ganhar Fé e Cultura. Use esses recursos para adquirir cartas da Romaria e construir seu baralho ao longo da partida.</p>
      <p>O jogo nasceu na Pró-Reitoria de Cultura da UFCA, criado por Caio Bruno com orientação da professora Amanda Pino.</p>
      <a className="textlink" href="/conheca-o-jogo">Conheça as regras <ArrowUpRight/></a>
    </div><div className="stage"><Fan ids={[16,4,1]}/></div></section>
    <section id="download"><div className="wrap"><Sun/><h2>Leve o jogo base<br/>para a mesa</h2>
      <p>Abra a pasta do jogo base no Google Drive, baixe os arquivos e imprima para jogar.</p><Drive/></div></section>
    </main>
    <Foot/>
    <dialog ref={dialog} aria-label="Carta ampliada" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>
      <button className="close" aria-label="Fechar" onClick={()=>dialog.current?.close()}><X/></button>
      <img src={'/cariri/'+(active+1)+'.webp'} alt={legends[active]}/>
      <div className="controls"><button aria-label="Anterior" onClick={()=>move(-1)}><ArrowLeft/></button>{number(active+1)} / 11<button aria-label="Próxima" onClick={()=>move(1)}><ArrowRight/></button></div>
    </dialog>
  </div>
}
