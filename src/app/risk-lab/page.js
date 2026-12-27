import SiteNav from "../components/SiteNav";
import RiskLab from "./RiskLab";
import Link from "next/link";
export const metadata={
  title:"Risk Lab | Abubakr Jallow",
  description:"Interactive educational tools for enterprise and operational risk management, including RCSA, KRIs, scenario analysis and Monte Carlo loss simulations.",
  alternates:{canonical:"/risk-lab"}
};
export default function RiskLabPage(){
 return <><SiteNav active="risk-lab"/><main id="main-content" className="lab-page">
  <div className="lab-shell pt-10 pb-16">
   <Link href="/" className="text-sm text-slate-400 hover:text-white">← Portfolio</Link>
   <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
    <div className="max-w-3xl"><p className="eyebrow">Interactive analytics</p><h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Risk Lab</h1><p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">Assess, monitor and quantify operational risk through seven hands-on tools built around a synthetic financial-services organization.</p></div>
    <div className="rounded-md border border-emerald-400/25 bg-emerald-400/5 px-3 py-2 text-xs font-medium text-emerald-300">Synthetic data · Educational use</div>
   </div>
   <RiskLab/>
   <footer className="mt-12 border-t border-white/10 pt-6 text-sm leading-6 text-slate-400">All scenarios, data and outcomes in Risk Lab are illustrative. This environment does not provide financial, regulatory, lending or audit advice. No data is sent to a server.</footer>
  </div></main></>;
}
