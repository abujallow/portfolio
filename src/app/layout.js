import "./globals.css";
const base="https://abubakrjallow.vercel.app";
export const metadata = {
  metadataBase:new URL(base),
  title: "Abubakr Jallow | Finance & Data Science Portfolio",
  description:"Finance and Data Science student at Canisius University focused on financial systems, enterprise and operational risk, and intelligent automation.",
  alternates:{canonical:"/"},
  openGraph:{title:"Abubakr Jallow | Finance & Data Science",description:"Experience, project case studies and interactive operational risk analytics.",type:"website",url:base,images:[{url:"/og-image.png",width:1200,height:630,alt:"Abubakr Jallow — Finance and Data Science"}]},
  twitter:{card:"summary_large_image",title:"Abubakr Jallow | Finance & Data Science",description:"Experience, projects and interactive risk analytics.",images:["/og-image.png"]},
};
const person={"@context":"https://schema.org","@type":"Person",name:"Abubakr Jallow",url:base,image:base+"/Canisius_Headshots-155.jpg",affiliation:{"@type":"CollegeOrUniversity",name:"Canisius University"},sameAs:["https://github.com/abujallow","https://www.linkedin.com/in/abubakr1/"],knowsAbout:["Finance","Data Science","Operational Risk Management","Enterprise Risk Management"]};
export default function RootLayout({children}){
 return <html lang="en" className="h-full"><body className="min-h-full flex flex-col"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}}/>{children}</body></html>;
}
