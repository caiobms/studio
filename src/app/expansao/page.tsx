'use client';
import { useState } from 'react';
import { ArrowDown, ArrowRight, Plus } from 'lucide-react';
import {GuideIndex,Glossary} from '../guide-tools';
import {Mast,Foot} from '../common';
import terms from './terms.json';
import '../home.css';
import '../conheca-o-jogo/guide.css';

const combos=[
 ['Duplas históricas','Jogue Lampião e Maria Bonita no mesmo turno. A ordem importa para os bônus. Dragão do Mar verifica se Chico da Matilde está na sua mesa ou no seu descarte.'],
 ['Sobras do turno','Rodolfo Teófilo permite guardar até três recursos. Pico Alto dá uma carta extra na reposição se você encerrar com dois ou mais recursos sobrando.'],
 ['Pilha de Banimento','Jangadeiro Jacaré gera um recurso por banimento no turno. Pedra de São Sebastião dá um recurso por par de cartas suas banidas. Gruta de Ubajara permite banir uma carta da mão para recuperar uma do descarte.'],
 ['A Jangada Libertadora','Se a sua ação levar a pilha a dez ou mais cartas, você cumpre o objetivo. Ao reivindicar os 15 pontos, embaralhe a pilha inteira de volta no Baralho Principal.'],
 ['Diversidade de tribos','Jovita Feitosa recompensa as tribos diferentes jogadas no turno. Conte cada uma só uma vez, incluindo Resistência, Política, Arte, Literatura, Comunidade, Natureza, Humor e Religião.']
];
export default function Expansion(){
 const [count,setCount]=useState(1);
 return <div className="cc guide extra"><Mast/><main>
 <section className="wrap learn"><div><div className="eyebrow">✦ Regras da expansão</div><h1>Cariri é<br/><em>Ceará!</em></h1>
 <p>Já conhece o <a className="manual" href="/conheca-o-jogo">jogo base</a>? Mantenha o turno, a pontuação e as condições de vitória. Veja o que muda ao misturar os dois conjuntos.</p>
 <div className="entrylinks"><a className="action" href="#combinar">Montar a partida <ArrowDown/></a><a href="/#roadmap" className="manual">Roadmap</a></div></div>
 <div className="pair"><img src="/cariri/38.webp" alt="Poesia com Rapadura"/><img src="/cariri/3.webp" alt="José de Alencar"/></div></section>
 <GuideIndex edition="extra"/>
 <section id="combinar"><div className="wrap chapter"><div className="eyebrow">01 / Preparação</div><h2>Dois conjuntos, uma Romaria</h2>
 <div className="instructions"><div><h3>63 do jogo base</h3><p>Use duas cópias de cada Personagem, Artefato e Evento. Para os demais tipos do Baralho Principal, use uma.</p></div><div><h3>78 da expansão</h3><p>Use duas cópias de cada Personagem e Cordel. As demais entram uma vez. Misture as 141 cartas e revele seis.</p></div><div><h3>9 Profecias</h3><p>Às cinco do jogo base, acrescente A Jangada Libertadora, ABC do Nordeste, A Lenda de Iracema e As Artimanhas de Pedro Malasartes. Embaralhe e revele três. Cada pessoa começa com cinco Igrejas e cinco Feiras e compra cinco cartas.</p></div></div>
 <details><summary>Regra de mesa opcional · Válvula de Escapamento<Plus/></summary><p>Combinem antes de jogar. Se terminar o turno sem conseguir adquirir nenhuma carta da Romaria, escolha entre guardar um recurso de Fé ou Cultura para o próximo turno e comprar uma carta do topo do seu baralho.</p></details>
 </div></section>
 <section className="wrap chapter anatomy" id="rima"><div><div className="eyebrow">02 / Cordéis</div><h2>Experimente a Rima</h2>
 <p>O efeito base sempre acontece. Quantas outras cartas de Cordel ou Literatura você já jogou neste turno?</p>
 <div className="parts">{[0,1,2,3].map(n=><button key={n} aria-pressed={n===count} onClick={()=>setCount(n)}>{n===3?'3+':n}</button>)}</div>
 <div aria-live="polite" className="answer" key={count}><p><strong>As Pelejas de Cego Aderaldo</strong><br/>Ganhe 1 de Cultura e 1 de Fé. {count?'A Rima também permite comprar uma carta.':'Ainda não há Rima.'}</p>
 <p><strong>José de Alencar</strong><br/>{count===3?'Rima Perfeita! Ganhe mais 3 de Cultura e compre uma carta.':'Para obter a Rima Perfeita, jogue pelo menos três dessas cartas antes de José de Alencar.'}</p></div></div>
 <div className="sold"><img key={count===3?'jose':'cordel'} src={count===3?'/cariri/3.webp':'/cariri/37.webp'} alt={count===3?'José de Alencar':'As Pelejas de Cego Aderaldo'}/>
 <div className="rhyme" key={count}>{count===3?'Rima perfeita':count?'Rima ativada':'Efeito base'}</div></div></section>
 <section className="ink" id="efeitos"><div className="wrap chapter"><div className="eyebrow">03 / Consulta rápida</div><h2>Efeitos das cartas</h2>
 <Glossary entries={[...terms,['Marca do Acervo','Reivindique a Marca quando uma carta permitir. Você fica com ela até outro jogador reivindicá-la. Por exemplo, o Escambo de Socorro Luna exige três ou mais tipos diferentes no seu descarte.']]}/>
 </div></section>
 <section id="combinacoes" className="wrap chapter"><div className="eyebrow">04 / Na mesa</div><h2>Combinações</h2>
 {combos.map(([title,desc])=><details key={title}><summary>{title}<Plus/></summary><p>{desc}</p></details>)}
 <a href="/conheca-o-jogo" className="textlink">Voltar ao jogo base <ArrowRight/></a></section>
 </main><Foot/></div>
}
