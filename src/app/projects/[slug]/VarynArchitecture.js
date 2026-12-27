"use client";

import { useState } from "react";
import { AudioLines, BrainCircuit, Database, FileCheck2, Monitor, ScanLine, ShieldCheck } from "lucide-react";
import styles from "./VarynArchitecture.module.css";

const layers = [
  {
    name: "Presentation", icon: Monitor, title: "Research dashboard",
    body: "The Next.js dashboard brings conversation, market data and research results into one view. A question can start with typed text or a voice transcript.",
    example: "An analyst asks how a bank’s funding changed in the latest quarter.",
  },
  {
    name: "Communication", icon: AudioLines, title: "One conversation channel",
    body: "The Next.js proxy forwards typed and transcribed questions to FastAPI. Server-sent events stream the answer back as it is written. Voice output can read the response aloud.",
    example: "The analyst sees the answer appear in the dashboard while the agent finishes its response.",
  },
  {
    name: "Intelligence", icon: BrainCircuit, title: "Model and tool selection",
    body: "The Python agent uses OpenRouter for reasoning. It can call registered tools, examine their results and request more evidence before answering. Fallback routing handles provider failures.",
    example: "A filing question calls for company evidence. A current share price alone cannot explain a change in deposits.",
  },
  {
    name: "Data integration", icon: Database, title: "Sources by research need",
    body: "Tools retrieve market prices from Yahoo Finance, filings from SEC EDGAR, economic series from FRED and consumer complaints from the CFPB. Source dates help identify stale observations.",
    example: "The SEC filing reader checks the bank, units and reporting dates before comparing deposit balances.",
  },
  {
    name: "Risk intelligence", icon: ScanLine, title: "Evidence and uncertainty",
    body: "The research tools calculate changes from comparable observations. The assessment separates reported figures from interpretation and can withhold an overall rating when coverage is incomplete.",
    example: "A fall in deposits warrants a closer look at funding. The change alone does not establish a liquidity crisis.",
  },
  {
    name: "Reporting", icon: FileCheck2, title: "Review and export",
    body: "A memo request requires confirmation. Varyn combines calculated tables, analyst narrative and citations in one report. The PDF, HTML and Markdown downloads share the same report ID.",
    example: "A reviewer can follow the filing citation and check both balances against the original document.",
  },
];

const security = {
  name: "Security & resilience", icon: ShieldCheck, title: "Controls across the system",
  body: "The gateway authenticates requests to the agent. Rate limits bound public use, and anonymous sessions cannot access owner memory. Health checks track source availability.",
  example: "A public visitor can research a bank without gaining access to the owner’s private context.",
};

export default function VarynArchitecture() {
  const [active, setActive] = useState(layers[0]);

  function control(layer, index) {
    const LayerIcon = layer.icon;
    const shared = layer === security;
    return (
      <button key={layer.name} type="button" aria-pressed={active === layer}
        aria-controls="layer-detail" onClick={() => setActive(layer)}
        className={shared ? styles.guard : styles.plate}>
        <LayerIcon aria-hidden size={18} />
        {layer.name}
        {!shared && <span aria-hidden className="ml-auto font-mono text-xs">0{index + 1}</span>}
      </button>
    );
  }

  return (
    <section aria-labelledby="architecture-heading" className="mt-6 lab-panel">
      <h2 id="architecture-heading" className="text-xl font-semibold">System architecture</h2>
      <p className="mt-2 text-sm leading-6 text-slate-400">
        Select a layer to trace a research question from the dashboard to a cited memo. Security controls apply throughout.
      </p>
      <div className="mt-6 grid items-center gap-7 md:grid-cols-2 lg:gap-12">
        <div role="group" aria-label="Architecture layers" className={styles.diagram}>
          <div className={styles.stack}>{layers.map(control)}</div>
          {control(security)}
        </div>
        <div id="layer-detail" aria-live="polite" aria-atomic="true" className={styles.detail}>
          {/* Overlap panels so the tallest sets the height at every viewport. */}
          {[...layers, security].map(layer => (
            <div key={layer.name} className={active === layer ? "" : "invisible"}>
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <layer.icon size={18} aria-hidden />{layer.name}
              </p>
              <h3 className="mt-3 text-2xl font-semibold">{layer.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{layer.body}</p>
              <div className="mt-6 border-l-2 border-emerald-400/60 pl-4">
                <h4 className="text-sm font-semibold">Bank research example</h4>
                <p className="mt-1 text-sm leading-6 text-slate-400">{layer.example}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
