import { Lightbulb, Vote, Palette, FlaskConical, Rocket } from 'lucide-react';
const phases = [
  [Lightbulb,'Concepção','Escolha das regiões do Ceará representadas na expansão.'],
  [Vote,'Votação','Escolha do estilo das cartas pela comunidade.'],
  [Palette,'Design','Ilustração das cartas e criação dos efeitos.'],
  [FlaskConical,'Playtests','Partidas de teste para ajustar custos e efeitos.'],
  [Rocket,'Lançamento','Cariri é Ceará! reúne 62 cartas diferentes para ampliar o jogo base.']
] as const;
const currentPhaseIndex=4;
export default function Roadmap(){
 return <section id="roadmap" className="wrap">
  <div className="eyebrow">✦ Cariri é Ceará!</div><h2>Roadmap da expansão</h2>
  <ol>{phases.map(([Icon,title,desc],i)=><li key={title} aria-current={i===currentPhaseIndex?'step':undefined}>
   <Icon size={28}/><small>{i===currentPhaseIndex?'Etapa atual':'0'+(i+1)}</small>
   <h3>{title}</h3><p>{desc}</p></li>)}</ol><a className="textlink" href="/expansao">Regras da expansão ↗</a>
 </section>
}
