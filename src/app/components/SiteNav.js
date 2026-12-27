"use client";
import Link from "next/link";
import {publishedArticles} from "../lib/insights";
import {Menu,X} from "lucide-react";
import {useEffect,useRef,useState} from "react";
const items=[
 {label:"About",href:"/#about",id:"about"},
 {label:"Experience",href:"/#experience",id:"experience"},
 {label:"Leadership",href:"/#leadership",id:"leadership"},
 {label:"Projects",href:"/projects",id:"projects"},
 {label:"Risk Lab",href:"/risk-lab",id:"risk-lab"},
 ...(publishedArticles.length?[{label:"Insights",href:"/insights",id:"insights"}]:[]),
 {label:"Contact",href:"/#contact",id:"contact"},
];
export default function SiteNav({active="home"}){
 const [open,setOpen]=useState(false),[section,setSection]=useState("home");
 const menuButton=useRef(null),navRef=useRef(null);
 useEffect(()=>{
  if(active!=="home")return;
  let scheduled=false;
  const update=()=>{scheduled=false;let current="home";for(const id of ["about","education","experience","leadership","skills","varyn","projects","risk-lab","contact"]){const node=document.getElementById(id);if(node&&node.getBoundingClientRect().top<=160)current=id;}setSection(current==="education"||current==="skills"?"about":current==="varyn"?"projects":current);};
  const scroll=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
  update();window.addEventListener("scroll",scroll,{passive:true});return()=>window.removeEventListener("scroll",scroll);
 },[active]);
 const current=active==="home"?section:active;
 const clickClose=()=>setOpen(false);
 return <header className="sticky top-0 z-40 border-b border-white/10 glass-nav">
 <a href="#main-content" className="skip-link">Skip to main content</a>
 <nav ref={navRef} aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8" onKeyDown={e=>{if(e.key==="Escape"&&open){setOpen(false);menuButton.current?.focus();}}}>
 <Link href="/" className="text-xl font-bold tracking-tight text-white" aria-label="AJ. Abubakr Jallow home" onClick={clickClose}>AJ.</Link>
 <div className="hidden lg:flex items-center gap-5 text-sm font-medium xl:gap-7">
 {items.map(item=><Link key={item.id} href={item.href} className={"nav-link "+(current===item.id?"nav-current":"")} aria-current={current===item.id?(item.href.startsWith("/#")?"location":"page"):undefined}>{item.label}</Link>)}
 <a target="_blank" rel="noreferrer" href="/resume.pdf" className="lab-button secondary">Resume <span className="sr-only">(opens in new tab)</span></a>
 </div>
 <button ref={menuButton} aria-label={open?"Close navigation menu":"Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} className="rounded-md border border-white/20 p-2 lg:hidden">{open?<X size={22}/>:<Menu size={22}/>}</button>
 </nav>
 {open&&<div id="mobile-navigation" className="border-t border-white/10 px-5 pb-5 pt-3 lg:hidden" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);menuButton.current?.focus();}}}><div className="grid gap-1">{items.map(item=><Link key={item.id} href={item.href} aria-current={current===item.id?(item.href.startsWith("/#")?"location":"page"):undefined} className={"py-3 nav-link "+(current===item.id?"nav-current":"")} onClick={clickClose}>{item.label}</Link>)}<a href="/resume.pdf" className="lab-button secondary w-fit" target="_blank" rel="noreferrer" onClick={clickClose}>Resume</a></div></div>}
 </header>;
}
