'use client';
import { useState,useEffect } from 'react';
import { Download,Menu,X } from 'lucide-react';
const drive = 'https://drive.google.com/drive/folders/18SSBW8kDq_4XODJhEUULfNVXD2Km_-Aq?usp=sharing';
function Brand(){return <a className="brand" href="/"><span className="mark"><img src="/cariri/verso.webp" alt="Cariri Cards"/></span></a>}
export function Drive(){return <a className="action" href={drive} target="_blank" rel="noopener noreferrer"><Download size={18}/> Baixar jogo base</a>}

export function Mast({home=false}:{home?:boolean}){
 const [menu,setMenu]=useState(false);
 const base=home?'':'/';
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
  const nav=<><a href="/expansao">Expansão</a><a href={base+"#roadmap"}>Roadmap</a><a href={base+"#intro"}>Jogo base</a><a href="/conheca-o-jogo">Como jogar</a></>;
return <header className="mast wrap"><Brand/><nav id="links" className={menu?'shown':''} onClick={()=>setMenu(false)}>{nav}</nav><Drive/>
    <button className="toggle" aria-label={menu?'Fechar menu':'Abrir menu'} aria-expanded={menu} aria-controls="links" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>}
export function Foot(){return <footer className="wrap"><Brand/><a href="https://forms.gle/MEsLmDeGK72SnJZw8" target="_blank" rel="noopener noreferrer">Formulário da expansão ↗</a><a href="mailto:caio.bruno@aluno.ufca.edu.br">Contato ↗</a><small>PROCULT · UFCA</small></footer>}
