"use client";
import {useState,useMemo,useEffect,useRef} from "react";
import {modules,risks,kriData,lossEvents,scenarioExamples} from "../lib/lab-data.mjs";
import {riskScore,residualRisk,kriStatus,simulateLoss,scenarioCost,auditRate,csv} from "../lib/risk.mjs";
import {Range,Select,Metric,Tag,Panel,Reset,Method,LinePlot,BarPlot,DownloadCSV,money,number,percent} from "../components/LabUI";
import {Grid3X3,ClipboardCheck,Activity,ChartNoAxesCombined,Database,GitBranch,ShieldCheck,ChevronRight} from "lucide-react";
const icons=[Grid3X3,ClipboardCheck,Activity,ChartNoAxesCombined,Database,GitBranch,ShieldCheck];
const palette={Low:"green",Moderate:"yellow",High:"orange",Critical:"red"};
const riskNames=risks.map(r=>r.name);
export default function RiskLab(){
 const [active,setActive]=useState("heat-map");
 const current=modules.find(m=>m.id===active);
 const contents={"heat-map":HeatMap,rcsa:RCSA,kri:KRI,"monte-carlo":MonteCarlo,"loss-events":LossEvents,scenarios:Scenarios,controls:Controls};
 const Component=contents[active];
 return <div className="lab-layout mt-8">
  <aside className="lab-sidebar" aria-label="Risk Lab modules">
   <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-slate-400">Analysis tools</p>
   <div className="grid gap-1">{modules.map((m,i)=>{const Icon=icons[i];return <button aria-pressed={active===m.id} key={m.id} className={"lab-nav "+(active===m.id?"selected":"")} onClick={()=>setActive(m.id)}><Icon size={19} aria-hidden/><span>{m.title}</span><ChevronRight size={15} className="ml-auto shrink-0 opacity-60" aria-hidden/></button>;})}</div>
  </aside>
  <div className="min-w-0" key={active}>
   <div className="mb-6"><p className="text-sm font-medium text-emerald-300">{current.group}</p><h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{current.title}</h2><p className="mt-2 leading-7 text-slate-400">{current.description}</p></div>
   <Component/>
  </div>
 </div>;
}
function HeatMap(){
 const [idx,setIdx]=useState(0),[l,setL]=useState(4),[i,setI]=useState(4),[appetite,setAppetite]=useState(9);
 const r=risks[idx],s=riskScore(l,i);
 function choose(v){const index=Number(v);setIdx(index);setL(risks[index].likelihood);setI(risks[index].impact);}
 return <div className="space-y-5">
  <div className="lab-metrics"><Metric label="Risk score" value={s.score+"/25"} detail="Likelihood × impact"/><Metric label="Risk rating" value={<Tag value={s.level}/>}/><Metric label="Appetite" value={s.score>appetite?"Outside":"Within"} detail={"Maximum score "+appetite} tone={s.score>appetite?"text-amber-300":"text-emerald-300"}/></div>
  <div className="lab-two">
   <Panel title="Risk matrix"><div className="grid grid-cols-[20px_minmax(0,1fr)] items-center gap-2"><span className="text-xs text-slate-400" style={{writingMode:"vertical-rl",transform:"rotate(180deg)"}}>Likelihood →</span><div className="risk-grid">
    <span/>{[1,2,3,4,5].map(n=><span className="text-center text-xs text-slate-400" key={"x"+n}>{n}</span>)}
    {[5,4,3,2,1].flatMap(row=>[<span key={"row"+row} className="text-center text-xs text-slate-400">{row}</span>,...[1,2,3,4,5].map(col=>{const a=riskScore(row,col);return <button type="button" key={row+"-"+col} aria-pressed={l===row&&i===col} onClick={()=>{setL(row);setI(col);}} className={"heat-cell tone-"+palette[a.level]+(l===row&&i===col?" heat-active":"")}><span className="font-semibold">{a.score}</span>{" "}<span className="text-[10px] sm:text-xs">{a.level}</span><span className="sr-only"> — Likelihood {row}, impact {col}</span></button>})])}
   </div></div><p className="mt-3 text-center text-xs text-slate-400">Impact →</p><div className="mt-4 flex flex-wrap gap-2">{Object.keys(palette).map(x=><Tag key={x} value={x}/>)}</div></Panel>
   <Panel title="Scenario settings" action={<Reset onClick={()=>{choose(0);setAppetite(9);}}/>}>
    <Select label="Risk scenario" value={String(idx)} onChange={choose} options={riskNames.map((label,value)=>({label,value:String(value)}))}/>
    <p className="my-4 text-sm leading-6 text-slate-400">{r.description}</p>
    <Range label="Likelihood" min={1} max={5} value={l} onChange={setL}/><Range label="Impact" min={1} max={5} value={i} onChange={setI}/><Range label="Risk appetite (score cap)" min={1} max={25} value={appetite} onChange={setAppetite}/>
    <p className="mt-3 text-sm text-slate-400">Risk owner: <span className="text-white">{r.owner}</span></p>
   </Panel>
  </div>
  <Method><p>Score = likelihood × impact. Low 1–5; Moderate 6–11; High 12–19; Critical 20–25. Compare against the selected appetite; ratings are ordinal and multiplication is a prioritization convention, not a probability or dollar-loss estimate.</p><p>Select any matrix cell or adjust ratings to explore alternative outcomes. Likelihood and impact run from 1 (lowest) to 5 (highest).</p></Method>
 </div>;
}
function RCSA(){
 const [idx,setIdx]=useState(1),[l,setL]=useState(3),[i,setI]=useState(4),[lr,setLR]=useState(1),[ir,setIR]=useState(1),[appetite,setAppetite]=useState(8),[treatment,setTreatment]=useState("Mitigate");
 const r=risks[idx],before=riskScore(l,i),after=residualRisk(l,i,lr,ir);
 function choose(v){const n=Number(v);setIdx(n);setL(risks[n].likelihood);setI(risks[n].impact);setLR(1);setIR(1);setTreatment("Mitigate");}
 const advice={Accept:"Document rationale and accountable approval; reconsider if outside appetite.",Mitigate:"Improve the control, assign ownership and retest before closing.",Transfer:"Evaluate contractual or insurance transfer; monitor retained exposure.",Avoid:"Evaluate discontinuing or redesigning the activity creating the risk."};
 return <div className="space-y-5"><div className="lab-metrics"><Metric label="Inherent risk" value={before.score} detail={before.level}/><Metric label="Residual risk" value={after.score} detail={after.level}/><Metric label="Decision" value={after.score>appetite?"Escalate":"Within appetite"} tone={after.score>appetite?"text-amber-300":"text-emerald-300"}/></div>
 <div className="lab-two"><Panel title="Assessment inputs" action={<Reset onClick={()=>{choose(1);setAppetite(8);}}/>}><Select label="Risk event" value={String(idx)} onChange={choose} options={riskNames.map((label,value)=>({label,value:String(value)}))}/><Range label="Inherent likelihood" min={1} max={5} value={l} onChange={setL}/><Range label="Inherent impact" min={1} max={5} value={i} onChange={setI}/><Range label="Likelihood reduction (rating steps)" min={0} max={4} value={lr} onChange={setLR}/><Range label="Impact reduction (rating steps)" min={0} max={4} value={ir} onChange={setIR}/><Range label="Risk appetite" min={1} max={25} value={appetite} onChange={setAppetite}/></Panel>
 <Panel title="Risk and control record"><dl className="lab-dl"><dt>Risk category</dt><dd>{r.category}</dd><dt>Process owner</dt><dd>{r.owner}</dd><dt>Existing control</dt><dd>{r.control}</dd><dt>Risk event</dt><dd>{r.description}</dd><dt>Inherent rating</dt><dd>{l} × {i} = {before.score} <Tag value={before.level}/></dd><dt>Residual rating</dt><dd>{after.likelihood} × {after.impact} = {after.score} <Tag value={after.level}/></dd></dl><div className="mt-6"><Select label="Proposed risk treatment" value={treatment} onChange={setTreatment} options={["Accept","Mitigate","Transfer","Avoid"]}/><p className="mt-3 text-sm leading-6 text-slate-300">{advice[treatment]}</p>{treatment==="Accept"&&after.score>appetite&&<p className="mt-2 text-amber-300 text-sm">Outside appetite. Acceptance requires an exception decision.</p>}</div></Panel></div>
 <Method><p>Residual ratings subtract explicitly assumed control-related rating steps, with a floor of 1. Multiplying the residual likelihood and impact gives the illustrative score. Rating reductions are scenario assumptions, not measured control effectiveness or percentage reductions in financial loss.</p></Method></div>;
}
function KRI(){
 const [idx,setIdx]=useState(0),[amber,setAmber]=useState(kriData[0].amber),[red,setRed]=useState(kriData[0].red);
 const m=kriData[idx],latest=m.values.at(-1),status=kriStatus(latest,amber,red,m.direction),maximum=m.unit==="%"&&m.direction==="lower"?100:Math.ceil(Math.max(...m.values,m.amber,m.red)*1.6);
 const fmt=n=>number(n)+(m.unit==="%"?"%":"");
 const step=(m.unit==="%"||m.unit==="hours") ? .1 : 1;
 function choose(v){const n=Number(v);setIdx(n);setAmber(kriData[n].amber);setRed(kriData[n].red);}
 function changeAmber(v){setAmber(v);if(m.direction==="higher"&&v>red||m.direction==="lower"&&v<red)setRed(v);}
 function changeRed(v){setRed(v);if(m.direction==="higher"&&v<amber||m.direction==="lower"&&v>amber)setAmber(v);}
 return <div className="space-y-5"><div className="lab-metrics"><Metric label={"Latest value ("+m.unit+")"} value={fmt(latest)} detail="June · synthetic"/><Metric label="Threshold status" value={<Tag value={status}/>}/><Metric label="Change from May" value={fmt(latest-m.values.at(-2))} detail={m.unit==="%"?"Percentage points":m.unit}/></div>
 <div className="lab-two"><Panel title="Six-month trend"><LinePlot values={m.values} labels={["Jan","Feb","Mar","Apr","May","Jun"]} label={m.name} format={fmt} thresholds={[{value:amber,label:"Amber",color:"#facc15"},{value:red,label:"Red",color:"#f87171"}]}/></Panel>
 <Panel title="Indicator settings" action={<Reset onClick={()=>choose(idx)}/>}>
 <Select label="Indicator" value={String(idx)} onChange={choose} options={kriData.map((k,value)=>({label:k.name,value:String(value)}))}/>
 <Range label="Amber threshold" min={0} max={maximum} step={step} value={amber} format={fmt} onChange={changeAmber}/>
 <Range label="Red threshold" min={0} max={maximum} step={step} value={red} format={fmt} onChange={changeRed}/>
 <p className="mt-4 text-sm text-slate-300">Breach direction: <strong>{m.direction==="higher"?"higher values are worse":"lower values are worse"}</strong>.</p><p className="mt-3 text-sm leading-6 text-slate-400">{status==="Green"?"Continue normal monitoring.":status==="Amber"?"Notify "+m.owner+" and review trends.":"Escalate to "+m.owner+". "+m.response}</p></Panel></div>
 <Panel title="Indicator register"><div role="region" aria-label="Scrollable data table" tabIndex={0} className="lab-table-wrap"><table className="lab-table"><thead><tr><th>Indicator</th><th>Latest</th><th>Status</th><th>Owner</th></tr></thead><tbody>{kriData.map((k,n)=><tr key={k.name}><th scope="row"><button className="text-left hover:underline text-emerald-300" onClick={()=>choose(n)}>{k.name}</button></th><td>{number(k.values.at(-1))} {k.unit}</td><td><Tag value={kriStatus(k.values.at(-1),n===idx?amber:k.amber,n===idx?red:k.red,k.direction)}/></td><td>{k.owner}</td></tr>)}</tbody></table></div></Panel>
 <Method><p>Amber and red thresholds are inclusive, with red evaluated first. Higher-worse metrics breach at or above thresholds; lower-worse metrics breach at or below thresholds. Settings keep thresholds ordered. All six-month values and escalation procedures are illustrative.</p></Method></div>;
}
const mcDefaults={frequency:5,severity:20000,cv:1,trials:5000,confidence:.95,seed:42};
function MonteCarlo(){
 const [settings,setSettings]=useState(mcDefaults),[base,setBase]=useState(mcDefaults),[active,setActive]=useState(mcDefaults),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const [result,setResult]=useState(()=>simulateLoss(mcDefaults)),[benchmark,setBenchmark]=useState(()=>simulateLoss(mcDefaults));
 const worker=useRef(null);
 useEffect(()=>()=>worker.current?.terminate(),[]);
 function reset(){worker.current?.terminate();worker.current=null;setBusy(false);setSettings(mcDefaults);setActive(mcDefaults);setBase(mcDefaults);const defaults=simulateLoss(mcDefaults);setResult(defaults);setBenchmark(defaults);setError("");}
 const update=(k,v)=>setSettings(s=>({...s,[k]:v}));
 const bins=useMemo(()=>{const max=Math.max(1,result.losses.at(-1)),w=max/10,counts=Array(10).fill(0);for(const loss of result.losses)counts[Math.min(9,Math.floor(loss/w))]++;return counts.map((count,n)=>({label:money(n*w)+"–"+money((n+1)*w),value:count}));},[result]);
 function run(){
   if(busy)return;
   const submitted={...settings};
   setBusy(true);setError("");
   const complete=({result:output,error:message})=>{if(message)setError(message);else{setResult(output);setActive(submitted);}setBusy(false);worker.current?.terminate();worker.current=null;};
   try{
     const job=new Worker(new URL("../lib/loss-worker.js",import.meta.url),{type:"module"});
     worker.current=job;job.onmessage=({data})=>complete(data);job.onerror=()=>complete({error:"Simulation could not run. Reset and try again."});job.postMessage(submitted);
   }catch{try{complete({result:simulateLoss(submitted)});}catch(e){complete({error:e.message});}}
 }
 return <div className="space-y-5"><div className="lab-metrics"><Metric label="Expected annual loss" value={money(result.expected)} detail={"Simulated mean "+money(result.mean)}/><Metric label={"VaR ("+Math.round(active.confidence*100)+"%)"} value={money(result.var)} detail="Empirical annual loss quantile"/><Metric label="Expected shortfall" value={money(result.es)} detail="Mean of worst tail loss mass"/></div>
 <div className="lab-two"><Panel title="Annual loss distribution"><BarPlot items={bins} label={"Frequency across "+number(active.trials)+" simulated years"}/><p className="mt-4 text-sm text-slate-400">Median {money(result.p50)} · 90th percentile {money(result.p90)}</p></Panel><Panel title="Model assumptions" action={<Reset onClick={reset}/>}>
 <Range label="Expected events / year" min={0} max={25} value={settings.frequency} onChange={v=>update("frequency",v)}/>
 <Range label="Mean severity / event" min={1000} max={100000} step={1000} value={settings.severity} format={money} onChange={v=>update("severity",v)}/>
 <Range label="Severity coefficient of variation" min={0} max={3} step={.1} value={settings.cv} onChange={v=>update("cv",v)}/>
 <Range label="Simulated years" min={1000} max={20000} step={1000} value={settings.trials} onChange={v=>update("trials",v)}/>
 <Range label="Confidence level" min={90} max={99} value={Math.round(settings.confidence*100)} format={n=>n+"%"} onChange={v=>update("confidence",v/100)}/>
 <Range label="Reproducible seed" min={1} max={100} value={settings.seed} onChange={v=>update("seed",v)}/>
 <button disabled={busy} className="lab-button primary mt-3 w-full" onClick={run}>{busy?"Running…":"Run simulation"}</button>
 <p aria-live="polite" className="mt-3 text-xs text-slate-400">{error||("Displayed results: "+active.trials.toLocaleString()+" trials, "+active.frequency+" events/year, seed "+active.seed+(JSON.stringify(settings)!==JSON.stringify(active)?" · inputs changed; run to update.":"."))}</p>
 </Panel></div>
 <Panel title="Scenario comparison" action={<button className="lab-button secondary" onClick={()=>{setBase({...active});setBenchmark(result);}}>Save run as baseline</button>}><div role="region" aria-label="Scrollable data table" tabIndex={0} className="lab-table-wrap"><table className="lab-table"><thead><tr><th>Result</th><th>Saved baseline ({Math.round(base.confidence*100)}%)</th><th>Current ({Math.round(active.confidence*100)}%)</th></tr></thead><tbody>{[["Expected loss","expected"],["Simulated mean","mean"],["VaR","var"],["Expected shortfall","es"]].map(([label,key])=><tr key={key}><th scope="row">{label}</th><td>{money(benchmark[key])}</td><td>{money(result[key])}</td></tr>)}</tbody></table></div></Panel>
 <Method><p>Annual event count N ~ Poisson(λ). Independent event severities are lognormal with arithmetic mean m and coefficient of variation c: σ² = ln(1+c²), μ = ln(m) − σ²/2. Annual loss is the sum of severities; E[loss] = λm. VaR is the empirical inverse-CDF quantile; ES averages exactly the worst 1−confidence mass, including fractional boundary observations.</p><p>Seeded sampling supports reproducibility, not certainty. Event independence, constant frequency and tail assumptions are simplifications. Compare scenarios at equal confidence levels. This is an educational model, not regulatory capital or a calibrated operational loss model.</p></Method></div>;
}
function LossEvents(){
 const [q,setQ]=useState(""),[category,setCategory]=useState("All categories"),[status,setStatus]=useState("All statuses"),[sort,setSort]=useState("Newest");
 const filtered=useMemo(()=>lossEvents.filter(r=>(category==="All categories"||r.category===category)&&(status==="All statuses"||r.status===status)&&Object.values(r).join(" ").toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==="Largest net loss"?b.net-a.net:sort==="Oldest"?a.date.localeCompare(b.date):b.date.localeCompare(a.date)),[q,category,status,sort]);
 const gross=filtered.reduce((s,r)=>s+r.gross,0),net=filtered.reduce((s,r)=>s+r.net,0);
 const breakdown=[...new Set(lossEvents.map(r=>r.category))].map(label=>({label,value:filtered.filter(r=>r.category===label).reduce((s,r)=>s+r.net,0)}));
 const monthly=Array.from({length:12},(_,i)=>filtered.filter(r=>Number(r.date.slice(5,7))===i+1).reduce((s,r)=>s+r.net,0));
 return <div className="space-y-5"><div className="lab-metrics"><Metric label="Events" value={filtered.length} detail="Filtered records"/><Metric label="Gross loss" value={money(gross)}/><Metric label="Net loss" value={money(net)} detail={"Recovery "+money(gross-net)}/></div>
 <div className="lab-two"><Panel title="Net loss by risk category"><BarPlot items={breakdown} format={money} label="Filtered cumulative loss"/></Panel><Panel title="Monthly loss"><LinePlot values={monthly} labels={["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]} label="2026 synthetic monthly net loss" format={money}/></Panel></div>
 <Panel title="Event register" action={<Reset onClick={()=>{setQ("");setCategory("All categories");setStatus("All statuses");setSort("Newest");}}/>}><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><label className="lab-field">Search records<input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Event, unit…"/></label><Select label="Risk category" value={category} onChange={setCategory} options={["All categories",...new Set(lossEvents.map(r=>r.category))]}/><Select label="Remediation status" value={status} onChange={setStatus} options={["All statuses","Open","In progress","Closed"]}/><Select label="Sort" value={sort} onChange={setSort} options={["Newest","Oldest","Largest net loss"]}/></div>
 <div className="flex justify-between items-center gap-3 my-3"><p className="text-sm text-slate-400">{filtered.length} of {lossEvents.length} events</p><DownloadCSV content={csv(filtered,["id","date","unit","category","event","gross","recovery","net","cause","deficiency","status"])} filename="synthetic-loss-events.csv"/></div>
 <div role="region" aria-label="Scrollable data table" tabIndex={0} className="lab-table-wrap"><table className="lab-table"><thead><tr>{["Event / date","Business unit","Category","Gross","Recovery","Net","Root cause","Control","Status"].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead><tbody>{filtered.map(r=><tr key={r.id}><th scope="row">{r.id} · {r.event}<span className="block text-slate-400">{r.date}</span></th><td>{r.unit}</td><td>{r.category}</td><td>{money(r.gross)}</td><td>{money(r.recovery)}</td><td>{money(r.net)}</td><td>{r.cause}</td><td>{r.deficiency}</td><td>{r.status}</td></tr>)}</tbody></table>{!filtered.length&&<p className="p-5 text-slate-400">No events match the filters.</p>}</div></Panel>
 <Method><p>Net loss = gross loss − recovery. Filters drive all summaries, charts and CSV export. Records are generated with a fixed seed to demonstrate reporting workflows; they do not correspond to an actual company or its losses.</p></Method></div>;
}
function Scenarios(){
 const [idx,setIdx]=useState(0),[p,setP]=useState(scenarioExamples[0]);
 const update=(k,v)=>setP(s=>({...s,[k]:v}));
 function choose(n){setIdx(Number(n));setP(scenarioExamples[Number(n)]);}
 const levels=[{name:"Baseline",h:1,r:0},{name:"Adverse",h:1.5,r:10},{name:"Severe",h:3,r:25}].map(s=>({...s,loss:scenarioCost({hours:p.hours*s.h,volume:p.volume,lossPerTransaction:p.cost,recovery:Math.max(0,p.recovery-s.r)/100,responsePerHour:p.response})}));
 return <div className="space-y-5"><div className="lab-metrics">{levels.map(s=><Metric key={s.name} label={s.name+" estimated cost"} value={money(s.loss.total)} detail={number(p.hours*s.h)+" hours of disruption"}/>)}</div>
 <div className="lab-two"><Panel title="Cost comparison"><BarPlot items={levels.map(s=>({label:s.name,value:s.loss.total}))} label="Total scenario estimate" format={money}/><div role="region" aria-label="Scrollable data table" tabIndex={0} className="lab-table-wrap mt-6"><table className="lab-table"><thead><tr><th>Scenario</th><th>Direct</th><th>Secondary</th><th>Unrecovered transactions</th></tr></thead><tbody>{levels.map(s=><tr key={s.name}><th scope="row">{s.name}</th><td>{money(s.loss.direct)}</td><td>{money(s.loss.secondary)}</td><td>{number(s.loss.unrecovered)}</td></tr>)}</tbody></table></div></Panel><Panel title="Disruption assumptions" action={<Reset onClick={()=>choose(0)}/>}>
 <Select label="Scenario" value={String(idx)} options={scenarioExamples.map((s,value)=>({label:s.name,value:String(value)}))} onChange={choose}/>
 <Range label="Baseline duration (hours)" min={1} max={48} value={p.hours} onChange={v=>update("hours",v)}/>
 <Range label="Transactions / hour" min={10} max={1000} step={10} value={p.volume} onChange={v=>update("volume",v)}/>
 <Range label="Estimated loss / unrecovered transaction" min={1} max={100} value={p.cost} onChange={v=>update("cost",v)} format={money}/>
 <Range label="Transactions recovered by controls" min={0} max={100} step={5} value={p.recovery} onChange={v=>update("recovery",v)} format={n=>n+"%"}/>
 <Range label="Response cost / hour" min={0} max={2000} step={50} value={p.response} onChange={v=>update("response",v)} format={money}/></Panel></div>
 <Method><p>Direct response cost = hours × response cost per hour. Estimated secondary transaction cost = hours × transaction volume per hour × unrecovered fraction × estimated loss per transaction. Adverse increases duration by 50% and reduces recovery by 10 percentage points; severe triples duration and reduces recovery by 25 points (floor zero). These assumptions illustrate sensitivity; reputational and regulatory losses are excluded.</p></Method></div>;
}
function Controls(){
 const [type,setType]=useState("Detective"),[design,setDesign]=useState("Adequate"),[tested,setTested]=useState(40),[exceptions,setExceptions]=useState(2),[frequency,setFrequency]=useState("Monthly"),[remediation,setRemediation]=useState("Open");
 const rate=auditRate(tested,exceptions),status=design==="Inadequate"||rate>.1?"Deficient":design==="Needs improvement"||rate>.05?"Review":"Effective";
 return <div className="space-y-5"><div className="lab-metrics"><Metric label="Tested items" value={tested}/><Metric label="Exception rate" value={percent(rate)} detail={exceptions+" exceptions"}/><Metric label="Illustrative assessment" value={<Tag value={status}/>}/></div>
 <div className="lab-two"><Panel title="Control testing" action={<Reset onClick={()=>{setType("Detective");setDesign("Adequate");setTested(40);setExceptions(2);setFrequency("Monthly");setRemediation("Open");}}/>}>
 <Select label="Control type" value={type} options={["Preventive","Detective","Corrective"]} onChange={setType}/>
 <p className="mt-2 text-sm leading-6 text-slate-400">{{Preventive:"Dual approval before releasing payments.",Detective:"Independent daily reconciliation identifies unmatched records.",Corrective:"Incident remediation restores affected transactions."}[type]}</p>
 <Select label="Design assessment" value={design} onChange={setDesign} options={["Adequate","Needs improvement","Inadequate"]}/>
 <Select label="Testing frequency" value={frequency} onChange={setFrequency} options={["Weekly","Monthly","Quarterly","Annually"]}/>
 <Range label="Sample size" min={10} max={100} step={5} value={tested} onChange={v=>{setTested(v);setExceptions(n=>Math.min(n,v));}}/>
 <Range label="Sample exceptions" min={0} max={tested} value={exceptions} onChange={setExceptions}/>
 <Select label="Remediation tracking" value={remediation} onChange={setRemediation} options={["Open","In progress","Closed"]}/>
 </Panel><Panel title="Assessment summary"><BarPlot items={[{label:"Conforming items",value:tested-exceptions},{label:"Exceptions",value:exceptions}]} label="Sample results"/><p className="mt-5 text-sm leading-6 text-slate-300">{status==="Effective"?"Illustrative criteria met; retain testing evidence.":status==="Review"?"Investigate exceptions and reassess control design.":"Escalate control deficiency, document remediation and schedule retesting."}</p><p className="mt-3 text-sm text-slate-400">Remediation: {remediation}{remediation==="Closed"&&status!=="Effective"?" · Closure still requires evidence and independent review.":""}</p></Panel></div>
 <Panel title="The Three Lines Model"><div className="grid gap-3 sm:grid-cols-3">{[["First line","Management operates the business, owns risks and performs controls."],["Second line","Specialist risk and compliance roles support, monitor and challenge management."],["Third line","Independent internal audit provides assurance and advice."]].map(([h,d])=><div className="lab-metric" key={h}><h4 className="text-emerald-300 font-medium">{h}</h4><p className="mt-2 text-sm leading-6 text-slate-300">{d}</p></div>)}</div><p className="mt-4 text-sm text-slate-400">The governing body oversees the organization and the alignment of these responsibilities. Reference: <a className="underline text-emerald-300" target="_blank" rel="noreferrer" href="https://www.theiia.org/globalassets/documents/about-us/about-internal-audit/three-lines-model-updated.pdf">The IIA’s Three Lines Model</a>.</p></Panel>
 <Method><p>Exception rate = exceptions / tested items. Illustrative criteria: inadequate design or exception rate above 10% is deficient; design needing improvement or exception rate above 5% requires review. These are demonstration thresholds, not professional audit standards. A sample does not establish population-wide effectiveness or replace professional judgment.</p></Method></div>;
}
