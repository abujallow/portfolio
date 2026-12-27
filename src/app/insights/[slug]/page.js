import {notFound} from "next/navigation";
import Link from "next/link";
import SiteNav from "../../components/SiteNav";
import {publishedArticles} from "../../lib/insights";
export async function generateMetadata({params}){
 const {slug}=await params,article=publishedArticles.find(a=>a.slug===slug);
 return article?{title:article.title+" | Abubakr Jallow",description:article.description,alternates:{canonical:"/insights/"+slug},openGraph:{title:article.title,description:article.description,type:"article",publishedTime:article.publishedAt}}:{robots:{index:false,follow:false}};
}
export default async function Insight({params}){
 const {slug}=await params,article=publishedArticles.find(a=>a.slug===slug);
 if(!article)notFound();
 return <><SiteNav active="insights"/><main id="main-content" className="section-shell py-12"><article className="mx-auto max-w-3xl"><Link href="/insights" className="text-emerald-300 hover:underline">← All insights</Link><header className="mt-8 border-b border-white/10 pb-8"><p className="text-sm text-emerald-300">{article.category}</p><h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{article.title}</h1><p className="mt-4 text-lg leading-8 text-slate-300">{article.description}</p><time dateTime={article.publishedAt} className="mt-4 block text-sm text-slate-400">{article.publishedAt}</time></header>{article.sections.map(section=><section key={section.heading} className="mt-8"><h2 className="text-2xl font-semibold">{section.heading}</h2>{section.paragraphs.map((paragraph,i)=><p key={i} className="mt-4 leading-8 text-slate-300">{paragraph}</p>)}</section>)}</article></main></>;
}
