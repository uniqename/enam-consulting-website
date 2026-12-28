import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { editorialPhotos } from '../../data/editorialVisuals';
import { PhotoCredit } from '../../components/editorial/EditorialVisual';
const areas=[
  {title:'Product ownership',path:'/product-leadership'},
  {title:'Governance, risk & compliance',path:'/grc'},
  {title:'AI governance',path:'/ai-governance'},
  {title:'Financial services',path:'/grc'},
  {title:'Data & analytics',path:'/ai-governance'},
  {title:'Technology transformation',path:'/enterprise-advisory'},
];
export default function EnterpriseFeature({standalone=false}:{standalone?:boolean}){
  const Heading=standalone ? "h1" : "h2";
  return <section id="enterprise-advisory" className="bg-[#203E34] py-20 lg:py-28 text-[#FAFAF9]">
    <div className="doxa-section grid lg:grid-cols-[1fr_0.8fr] gap-12 lg:gap-20">
      <div>
        <p className="doxa-eyebrow text-[#D3B77B] mb-6">Enterprise &amp; Advisory</p>
        <Heading className="doxa-display text-5xl lg:text-7xl leading-[0.96] tracking-tight">Enterprise experience.<br/><em className="font-normal">Meaningful impact.</em></Heading>
        <p className="mt-6 text-lg text-[#F0EDE8] leading-relaxed max-w-xl">Our background in enterprise product leadership, governance, risk and compliance brings depth and discipline to the solutions we deliver.</p>
        <Link to={standalone?"#enterprise-service-details":"/enterprise-advisory"} onClick={standalone?()=>document.getElementById("enterprise-service-details")?.scrollIntoView({behavior:"smooth"}):undefined} className="inline-flex items-center gap-2 border-b border-[#D3B77B] pb-2 text-[#D3B77B] mt-8 font-medium">Discover our expertise <ArrowUpRight size={18}/></Link>
      </div>
      <div className="self-center min-w-0">
        <figure className="mb-6"><img src={editorialPhotos.structure.src} alt={editorialPhotos.structure.alt} className="block w-full aspect-[16/8] object-cover" loading="lazy" decoding="async"/><PhotoCredit photo={editorialPhotos.structure} className="mt-2 text-[#D7D2C6]"/></figure>
        <div className="grid sm:grid-cols-2 gap-x-8">
        {areas.map(a=><Link key={a.title} to={a.path} className="group flex items-start justify-between gap-2 border-t border-white/25 py-5 text-base text-[#F0EDE8] hover:text-[#D3B77B]"><span>{a.title}</span><ArrowUpRight size={16} className="shrink-0 text-[#D3B77B]"/></Link>)}
        </div>
      </div>
    </div>
  </section>;
}
