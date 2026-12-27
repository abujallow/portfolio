import Image from "next/image";
// Only owner-approved, contextual photographs should be supplied. No placeholders.
export default function LeadershipGallery({photos=[]}){
 if(!photos.length)return null;
 return <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{photos.map(photo=><figure key={photo.src} className="rounded-lg overflow-hidden border border-white/10"><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="aspect-[4/3] w-full object-cover"/><figcaption className="p-4 text-sm text-slate-300">{photo.caption}</figcaption></figure>)}</div>;
}
