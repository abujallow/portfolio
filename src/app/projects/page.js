import {allStudies} from "../lib/case-studies";
import SiteNav from "../components/SiteNav";
import ProjectExplorer from "../components/ProjectExplorer";
export const metadata={title:"Projects | Abubakr Jallow",description:"Technical case studies in finance, data science, operational risk and intelligent systems.",alternates:{canonical:"/projects"}};
export default function Projects(){
 return <><SiteNav active="projects"/><main id="main-content" className="section-shell py-16"><p className="eyebrow">Selected work</p><h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Project portfolio</h1><p className="mt-4 max-w-2xl text-slate-400 leading-7">Explore the business problem, technical approach, trade-offs and interactive demonstrations behind seven projects.</p><div className="mt-10"><ProjectExplorer projects={allStudies}/></div></main></>;
}
