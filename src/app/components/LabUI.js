"use client";

import {useId} from "react";

export const money = n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
export const percent = n=> (n*100).toFixed(2)+"%";
export const number = n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(n);
export function Range({label,value,onChange,min,max,step=1,format=number}){
  const id=useId();
  return <div className="lab-field"><div className="flex items-baseline justify-between gap-3"><label htmlFor={id}>{label}</label><output htmlFor={id} className="tabular-nums text-emerald-300">{format(value)}</output></div><input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/><div className="flex justify-between text-xs text-slate-400"><span>{format(min)}</span><span>{format(max)}</span></div></div>;
}
export function Select({label,value,onChange,options}){
  const id=useId();
  return <div className="lab-field"><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={typeof o==="string"?o:o.value} value={typeof o==="string"?o:o.value}>{typeof o==="string"?o:o.label}</option>)}</select></div>;
}
export function Metric({label,value,detail,tone=""}){
  return <div className="lab-metric"><p className="text-sm text-slate-400">{label}</p><p className={"mt-2 break-words text-2xl font-semibold tracking-tight tabular-nums "+tone}>{value}</p>{detail&&<p className="mt-2 text-xs leading-5 text-slate-400">{detail}</p>}</div>;
}
export function Tag({value}){
  const tone={Critical:"red",High:"orange",Moderate:"yellow",Low:"green",Red:"red",Amber:"yellow",Green:"green",Effective:"green",Review:"yellow",Deficient:"red"}[value]||"neutral";
  return <span className={"risk-tag tone-"+tone}>{value}</span>;
}
export function Panel({title,children,action}){
  return <section className="lab-panel"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h3 className="text-base font-semibold text-white">{title}</h3>{action}</div>{children}</section>;
}
export function Reset({onClick}){
  return <button type="button" onClick={onClick} className="lab-button secondary text-xs">Reset defaults</button>;
}
export function Method({children}){
  return <details className="lab-method" open><summary>Method &amp; limitations</summary><div className="mt-3 space-y-2 text-sm leading-6 text-slate-400">{children}</div></details>;
}
export function LinePlot({values,labels,label,format=number,thresholds=[],unit=""}){
  const [min,max]=[Math.min(...values,...thresholds.map(t=>t.value)),Math.max(...values,...thresholds.map(t=>t.value))];
  const span=max-min||1, low=min-span*.1, high=max+span*.1;
  const width=560,height=230,left=80,right=18,top=20,bottom=40;
  const x=i=>left+(width-left-right)*i/Math.max(1,values.length-1),y=v=>top+(height-top-bottom)*(high-v)/(high-low);
  const ticks=Array.from({length:5},(_,i)=>low+(high-low)*i/4);
  const points=values.map((v,i)=>x(i)+","+y(v)).join(" ");
  const indexes=[...new Set([0,Math.floor((values.length-1)/2),values.length-1])];
  return <figure className="min-w-0">
    <figcaption className="mb-2 text-sm font-medium text-slate-300">{label}{unit&&" ("+unit+")"}</figcaption>
    <svg role="img" aria-label={label+", starts at "+format(values[0])+", ends at "+format(values.at(-1))} viewBox={"0 0 "+width+" "+height} className="w-full" style={{fontFamily:"inherit"}}>
      {ticks.map((v,i)=><g key={i}><line x1={left} y1={y(v)} x2={width-right} y2={y(v)} stroke="#28342f"/><text x={left-8} y={y(v)+4} textAnchor="end" fill="#aab7bc" fontSize="12">{format(v)}</text></g>)}
      {thresholds.map(t=><g key={t.label}><line x1={left} y1={y(t.value)} x2={width-right} y2={y(t.value)} stroke={t.color} strokeDasharray="5 5"/><text x={width-right-2} y={y(t.value)-5} fill={t.color} textAnchor="end" fontSize="11">{t.label}</text></g>)}
      <polygon points={left+","+(height-bottom)+" "+points+" "+x(values.length-1)+","+(height-bottom)} fill="#34d399" opacity=".07"/>
      <polyline points={points} fill="none" stroke="#6ee7b7" strokeWidth="2.6" strokeLinejoin="round"/>
      {indexes.map(i=><g key={i}><circle cx={x(i)} cy={y(values[i])} r="3.5" fill="#6ee7b7"/><text x={x(i)} y={height-12} textAnchor={i===0?"start":i===values.length-1?"end":"middle"} fill="#aab7bc" fontSize="12">{labels?.[i]??i+1}</text></g>)}
    </svg>
    <details className="mt-2 text-xs text-slate-400"><summary className="cursor-pointer">View chart data</summary><div role="region" aria-label="Scrollable data table" tabIndex={0} className="lab-table-wrap mt-2"><table className="lab-table"><thead><tr><th scope="col">Period</th><th scope="col">Value</th></tr></thead><tbody>{values.map((v,i)=><tr key={i}><th scope="row">{labels?.[i]??i+1}</th><td>{format(v)}</td></tr>)}</tbody></table></div></details>
  </figure>;
}
export function BarPlot({items,format=number,label}){
  const max=Math.max(1,...items.map(item=>item.value));
  return <figure><figcaption className="mb-4 text-sm font-medium text-slate-300">{label}</figcaption><div className="space-y-3">{items.map(item=><div key={item.label}><div className="mb-1 flex justify-between gap-2 text-xs text-slate-300"><span>{item.label}</span><span className="tabular-nums">{format(item.value)}</span></div><div className="h-2 rounded-sm bg-white/10"><div className="h-full rounded-sm bg-emerald-400/80" style={{width:(item.value/max*100)+"%"}}/></div></div>)}</div></figure>;
}
export function DownloadCSV({content,filename}){
  return <button className="lab-button secondary" type="button" onClick={()=>{
    const url=URL.createObjectURL(new Blob([content],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }}>Export CSV</button>;
}
