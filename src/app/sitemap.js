import {allStudies} from "./lib/case-studies";
import {publishedArticles} from "./lib/insights";
export default function sitemap(){const base="https://abubakrjallow.vercel.app";return ["","/risk-lab","/projects",...allStudies.map(p=>"/projects/"+p.slug),...(publishedArticles.length?["/insights",...publishedArticles.map(a=>"/insights/"+a.slug)]:[])].map(path=>({url:base+path}));}
