import {notFound} from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight,ArrowUpRight} from "lucide-react";
import {allStudies} from "../../lib/case-studies";
import SiteNav from "../../components/SiteNav";
import VarynArchitecture from "./VarynArchitecture";
import ProjectDemo from "./ProjectDemo";
export function generateStaticParams(){return allStudies.map(p=>({slug:p.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}){const {slug}=await params;const p=allStudies.find(x=>x.slug===slug);return p?{title:p.title+" | Abubakr Jallow",description:p.description,alternates:{canonical:"/projects/"+slug}}:{};}
export default async function Study({params}){
 const {slug}=await params,p=allStudies.find(x=>x.slug===slug);
 if(!p)notFound();
 return <><SiteNav active="projects"/><main id="main-content" className="section-shell w-full py-12 md:py-16">
 <Link href="/projects" className="text-sm text-slate-400 hover:text-white">← All projects</Link>
 <header className="mt-8 grid gap-8 items-center lg:grid-cols-[1fr_1fr]">
 <div><p className="eyebrow">{slug==="varyn"?"Flagship project":"Technical case study"}</p><h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1><p className="mt-5 text-lg leading-8 text-slate-300">{p.description}</p><div className="mt-5 flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-slate-300">{t}</span>)}</div><div className="mt-7 flex flex-wrap gap-3"><a className="lab-button primary" href="#demonstration">Explore demonstration</a>{p.sourceAvailable?<a className="lab-button secondary" href={p.github} target="_blank" rel="noreferrer">Source repository <ArrowUpRight size={16}/></a>:<span className="text-sm self-center text-slate-400">Original source currently unavailable</span>}{slug==="varyn"&&<a href="https://varyn-ai.vercel.app/" className="lab-button secondary" target="_blank" rel="noreferrer">Open Varyn live <ArrowUpRight size={16}/></a>}</div></div>
 <div className="relative w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black aspect-[4/3]"><Image src={p.image} alt={p.title+" interface from the existing portfolio"} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-contain"/></div>
 </header>
 <section className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]"><div className="lab-panel"><h2 className="text-xl font-semibold">Business problem</h2><p className="mt-4 leading-7 text-slate-400">{p.problem}</p>{slug!=="varyn" && <><h3 className="mt-6 font-semibold">Professional relevance</h3><p className="mt-2 leading-7 text-slate-400">{p.impact}</p></>}</div>
 {slug==="varyn" ? <div className="lab-panel"><h2 className="text-xl font-semibold">Professional relevance</h2><p className="mt-4 leading-7 text-slate-400">{p.impact}</p></div> : <div className="lab-panel"><h2 className="text-xl font-semibold">System architecture</h2><ol className="mt-5 grid gap-2">{p.architecture.map((step,i)=><li key={step} className="flex items-center gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-emerald-400/10 text-xs font-semibold text-emerald-300">{i+1}</span><span className="text-slate-300 text-sm leading-6">{step}</span>{i<p.architecture.length-1&&<ArrowRight aria-hidden size={15} className="ml-auto text-slate-500"/>}</li>)}</ol></div>}
 </section>
 {slug==="varyn" && <VarynArchitecture />}
 <section className="mt-6 lab-panel"><h2 className="text-xl font-semibold">Methodology &amp; validation</h2><div className="mt-4 grid gap-6 lg:grid-cols-2"><div><h3 className="font-semibold text-emerald-300">Implementation</h3><p className="mt-2 leading-7 text-slate-400">{p.method}</p></div><div><h3 className="font-semibold text-emerald-300">Evidence</h3><p className="mt-2 leading-7 text-slate-400">{p.validation}</p></div></div></section>
 <section id="demonstration" className="mt-14"><p className="eyebrow">Interactive example</p><h2 className="mt-3 mb-6 text-3xl font-semibold">Explore the workflow</h2><ProjectDemo slug={slug}/></section>
 <section className="mt-10 grid gap-5 md:grid-cols-2"><div className="lab-panel"><h2 className="text-xl font-semibold">Limitations</h2><p className="mt-3 leading-7 text-slate-400">{p.limits}</p></div><div className="lab-panel"><h2 className="text-xl font-semibold">Learning &amp; next steps</h2><p className="mt-3 leading-7 text-slate-400">{p.learned}</p><Link href="/risk-lab" className="mt-5 inline-flex items-center gap-2 text-emerald-300 hover:underline">Continue in Risk Lab <ArrowRight size={16}/></Link></div></section>
 </main></>;
}
