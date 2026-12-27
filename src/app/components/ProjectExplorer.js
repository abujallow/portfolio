"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
export default function ProjectExplorer({projects,compact=false}){
 const [q,setQ]=useState(""),[filter,setFilter]=useState("All");
 const tags=["All","Featured","Python","Java","AI"];
 const filtered=projects.filter(p=>(filter==="All"||filter==="Featured"&&p.featured||p.tags.includes(filter))&&[p.title,p.description,...p.tags].join(" ").toLowerCase().includes(q.toLowerCase()));
 return <div><div className="mb-6 flex flex-wrap justify-between items-end gap-4">
  <div className="flex flex-wrap gap-2" aria-label="Filter projects">{tags.map(t=><button aria-pressed={t===filter} className={"project-filter "+(t===filter?"selected":"")} key={t} onClick={()=>setFilter(t)}>{t}</button>)}</div>
  <label className="lab-field w-full sm:w-64 !mb-0"><span className="sr-only">Search projects</span><input placeholder="Search projects…" type="search" value={q} onChange={e=>setQ(e.target.value)}/></label>
 </div>
 <p role="status" className="mb-4 text-sm text-slate-400">{filtered.length} {filtered.length===1?"project":"projects"}</p>
 <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map(p=><article key={p.slug} className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101410] transition hover:border-emerald-400/50"><Link href={"/projects/"+p.slug} className="relative aspect-video block overflow-hidden bg-black"><Image src={p.image} alt={p.title+" project screenshot"} fill sizes="(max-width:768px) 100vw,(max-width:1280px) 50vw, 33vw" className="object-contain transition duration-500 group-hover:scale-[1.025]"/></Link><div className="flex flex-1 flex-col p-5"><p className="text-xs text-emerald-300">{p.tags.slice(0,3).join(" · ")}</p><h3 className="mt-3 text-xl font-semibold"><Link href={"/projects/"+p.slug}>{p.title}</Link></h3><p className="mt-3 text-sm leading-6 text-slate-400">{compact?p.impact:p.description}</p><Link className="mt-auto pt-6 inline-flex gap-2 items-center font-medium text-sm text-white hover:text-emerald-300" href={"/projects/"+p.slug}>View case study <ArrowUpRight size={15}/></Link></div></article>)}</div>
 {!filtered.length&&<div className="lab-panel text-slate-400">No projects match this search. <button className="text-emerald-300 underline" onClick={()=>{setQ("");setFilter("All");}}>Clear filters</button></div>}
 </div>;
}
