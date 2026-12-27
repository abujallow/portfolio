import {notFound} from "next/navigation";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import {publishedArticles} from "../lib/insights";
export const metadata={title:"Professional insights | Abubakr Jallow",description:"Approved articles on finance, risk and data science.",alternates:{canonical:"/insights"}};
export default function Insights(){
 if(!publishedArticles.length)notFound();
 return <><SiteNav active="insights"/><main id="main-content" className="section-shell py-12"><h1 className="text-4xl font-semibold">Professional insights</h1><div className="mt-8 grid gap-5 sm:grid-cols-2">{publishedArticles.map(article=><article key={article.slug} className="lab-panel"><p className="text-sm text-emerald-300">{article.category}</p><h2 className="mt-2 text-xl font-semibold"><Link href={"/insights/"+article.slug}>{article.title}</Link></h2><p className="mt-3 leading-7 text-slate-300">{article.description}</p><time className="mt-3 block text-sm text-slate-400" dateTime={article.publishedAt}>{article.publishedAt}</time></article>)}</div></main></>;
}
