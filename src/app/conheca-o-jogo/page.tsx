'use client';
import {useState,useRef} from 'react';
import {ArrowDown, ArrowRight, ArrowLeft, X, Plus} from 'lucide-react';
import {Mast,Foot} from '../common';
import '../home.css';
import './guide.css';

const steps=[
 ['Revelação','Jogar cartas da mão é grátis. Jogue quantas quiser, em qualquer ordem. Resolva os efeitos e some a Fé e a Cultura geradas.','Se jogar três Igrejas e duas Feiras de Artesanato, você terá 3 de Fé e 2 de Cultura.'],
 ['Ação','Use Fé e Cultura somente para adquirir cartas da Romaria. Faça quantas aquisições puder pagar e reivindique Profecias em qualquer ordem.','O Soldadinho do Araripe custa 1 de Fé e 1 de Cultura. Com a reserva do exemplo, sobram 2 de Fé e 1 de Cultura. Coloque a carta no seu descarte e reponha a vaga imediatamente.'],
 ['Limpeza','Mova para o descarte todas as cartas que jogou e as que ficaram na mão. Observe as exceções indicadas nas cartas.','As três Igrejas e as duas Feiras vão para o descarte, onde já está o Soldadinho.'],
 ['Puxar','Perca os recursos que sobraram e compre cinco cartas. Se acabar o baralho pessoal, embaralhe seu descarte e continue comprando até completar a mão.','A Fé e a Cultura que sobraram não passam para o turno seguinte. O Soldadinho poderá aparecer quando você embaralhar o descarte.']
];
const types:[string,string,number][]=[
 ['Lenda','Padre Cícero',4],['Lenda Menor','Rachel de Queiroz',1],['Personagem','Irmãos Aniceto',16],['Patrimônio','Colina do Horto',35],['Artefato','Xilogravura',45],['Evento','Expocrato',38],['Agouro','A Seca de 15',31],['Profecia','O Boqueirão de Lavras',51]
];
const terms=[
 ['Avexado','Depois de jogar a carta e resolver seu efeito, bana-a no fim do turno. Ela fica fora do descarte.'],
 ['Promessa','Você escolhe se paga o custo adicional indicado na carta. Se pagar, resolva também o efeito extra.'],
 ['Marca do Acervo','Reivindique a Marca quando uma carta permitir. Ela permanece com você até outra pessoa reivindicá-la.'], ['Acervo','Confira os tipos de carta no seu descarte. Com três ou mais tipos diferentes, ative o efeito de Acervo.'],
 ['Romaria','É a fileira central de cartas disponíveis para aquisição. Como palavra-chave, ativa um efeito quando você adquire as cartas indicadas no mesmo turno.'],
 ['Agouro','Jogue o Agouro na área de um oponente. Ele sofre o efeito temporário e, no fim do turno dele, coloca o Agouro no próprio descarte.']
];
const notes=[
 ['Prestígio','A estrela vale 1 ponto no fim da partida. Esse valor não faz parte do custo.'],
 ['Custo','Para adquirir o Soldadinho, pague 1 de Fé (azul) e 1 de Cultura (verde).'],
 ['Tipo','É um Personagem da categoria Natureza. Outros efeitos podem citar essas características.'],
 ['Efeito','Ao jogar, ganhe 1 de Fé e 1 de Cultura. Se controlar um Patrimônio de Natureza, compre também uma carta.']
];
const image=(id:number)=>'/cariri/base'+id+'.webp';
export default function Rules(){
 const [phase,step]=useState(0),[note,explain]=useState(1),[example,choose]=useState(0);
 const modal=useRef<HTMLDialogElement>(null);
 return <div className="cc guide"><Mast/>
 <main>
 <section id="objetivo" className="wrap learn">
 <div><div className="eyebrow">✦ Jogo base</div><h1>Como<br/><em>jogar</em></h1>
 <p>Comece com dez cartas. Use Fé e Cultura para adquirir novas cartas na Romaria, cumpra Profecias e termine a partida com mais <strong>Prestígio</strong> que seus adversários.</p>
 <div className="entrylinks"><a className="action" href="#preparo">Preparar a mesa <ArrowDown size={18}/></a><a className="manual" download="Cariri Cards - Livro de Regras.pdf" href="/cariri/manual.pdf">Baixar manual (PDF)</a></div></div>
 <div className="pair"><img src={image(52)} alt="Feira de Artesanato, mais uma Cultura"/><img src={image(55)} alt="Igreja, mais uma Fé"/></div>
 </section>
 <div className="guidebar"><div className="wrap">{['preparo','turno','carta','tipos','termos','vitoria'].map((id,i)=><a key={id} href={'#'+id}>{['Preparação','Turno','Anatomia','Tipos','Palavras-chave','Vitória'][i]}</a>)}</div></div>
 <section id="preparo" className="wrap chapter"><div className="eyebrow">01 / Preparação</div><h2>Monte a Romaria</h2>
 <div className="tableau">{[4,16,35,29,45,1].map((id,i)=><img key={id} src={image(id)} alt={['Padre Cícero','Irmãos Aniceto','Colina do Horto','Soldadinho do Araripe','Xilogravura','Rachel de Queiroz'][i]}/>)}</div>
 <div className="instructions">{[['6 cartas na Romaria','Embaralhe o Baralho Principal. Abra as seis primeiras cartas em uma fileira e deixe o restante ao lado, virado para baixo.'],['3 Profecias abertas','Embaralhe as cinco Profecias e revele três. Deixe esses objetivos públicos à vista de todos.'],['5 cartas na mão','Há quatro baralhos iniciais iguais. Cada pessoa embaralha cinco Igrejas e cinco Feiras de Artesanato e compra cinco cartas.']].map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></section>
 <section id="turno" className="rust"><div className="wrap chapter"><div className="eyebrow">02 / Na sua vez</div><h2>Um turno na prática</h2>
 <div className="steps">{steps.map(([name],i)=><button aria-pressed={i===phase} key={name} onClick={()=>step(i)}>0{i+1} · {name}</button>)}</div>
 <div className="lesson" key={phase} aria-live="polite"><div><p>{steps[phase][1]}</p>{phase===1&&<p>Se cumprir uma Profecia pública, anuncie, pegue a carta e coloque-a na sua área de pontuação.</p>}</div><p><strong>Na mesa</strong>{steps[phase][2]}</p></div>
 <div className="controls"><button aria-label="Fase anterior" onClick={()=>step((phase+3)%4)}><ArrowLeft/></button>{phase+1} / 4<button aria-label="Próxima fase" onClick={()=>step((phase+1)%4)}><ArrowRight/></button></div>
 </div></section>
 <section className="wrap chapter anatomy" id="carta"><div><div className="eyebrow">03 / Anatomia</div><h2>Leia a carta</h2><p>Explore o Soldadinho do Araripe. Escolha uma parte da carta para ver como ela funciona.</p>
 <div className="parts">{notes.map(([name],i)=><button key={name} aria-pressed={i===note} onClick={()=>explain(i)}>{name}</button>)}</div><p aria-live="polite">{notes[note][1]}</p></div>
 <div className="sold"><img src={image(29)} alt="Soldadinho do Araripe"/><span aria-hidden className={'spot n'+note}/></div></section>
 <section id="tipos" className="ink"><div className="wrap chapter"><div className="eyebrow">04 / Exemplos do jogo base</div><h2>Tipos de cartas</h2>
 <div className="samples">{types.map(([type,name,id],i)=><button key={id} onClick={()=>{choose(i);modal.current?.showModal()}}><span><img src={image(id)} alt={name} loading="lazy"/></span>{type}</button>)}</div>
 </div></section>
 <section id="termos" className="wrap chapter"><div className="eyebrow">05 / Consulta rápida</div><h2>Palavras-chave</h2>
 {terms.map(([name,desc])=><details key={name}><summary>{name}<Plus/></summary><p>{desc}</p></details>)}</section>
 <section id="vitoria" className="rust"><div className="wrap chapter"><div className="eyebrow">06 / Fim da partida</div><h2>Quem vence?</h2>
 <div className="instructions"><div><h3>Quando parar</h3><p>A partida termina imediatamente quando alguém reivindica a terceira Profecia ou quando o Baralho Principal se esgota.</p></div>
 <div><h3>Some o Prestígio</h3><p>Conte os pontos das cartas do seu baralho, da sua mão e do descarte. Acrescente os pontos das Profecias que você reivindicou.</p></div>
 <div><h3>Confira o resultado</h3><p>Vence quem somar mais Prestígio. Em caso de empate, vence quem tiver mais Lendas.</p></div></div>
 <a className="action" href="/expansao">Regras da expansão <ArrowRight/></a></div></section>
 </main><Foot/>
 <dialog aria-label={types[example][1]} ref={modal} onClick={e=>{if(e.target===e.currentTarget) modal.current?.close()}}><button className="close" aria-label="Fechar" onClick={()=>modal.current?.close()}><X/></button><img className={example===7?'wide':''} src={image(types[example][2])} alt={types[example][1]}/></dialog>
 </div>
}
