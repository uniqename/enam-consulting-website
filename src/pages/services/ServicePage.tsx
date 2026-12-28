import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { servicePages, type ServicePath } from '../../data/servicePages';
import Services from '../../features/landing/ServiceTier';
import BusinessGrowth from '../../features/landing/BusinessGrowth';
import JanuaryCampaign from '../../features/landing/JanuaryCampaign';
import ClaritySprint from '../../features/landing/ClaritySprint';
import EnterpriseFeature from '../../features/landing/EnterpriseFeature';
import { editorialPhotos } from '../../data/editorialVisuals';
import { EditorialPhotoPanel } from '../../components/editorial/EditorialVisual';
import { editorialFilms } from '../../data/editorialFilms';
import CinematicVisual, { FilmCredit } from '../../components/editorial/CinematicVisual';
const servicePhotos={
  'business-solutions':editorialPhotos.meeting,
  'digital-solutions':editorialPhotos.digital,
  'automation':editorialPhotos.digital,
  'creative-studio':editorialPhotos.journal,
  'product-leadership':editorialPhotos.meeting,
  'grc':editorialPhotos.structure,
  'ai-governance':editorialPhotos.innovation,
  'public-sector':editorialPhotos.structure,
};

export function EnterprisePage(){
  return <div className="doxa-marketing pt-20"><EnterpriseFeature standalone/><Services/><div className="doxa-section py-12"><Link className="doxa-text-link" to="/public-sector">Public-sector consulting <ArrowUpRight size={18}/></Link></div></div>;
}
export function CampaignPage(){
  return <div className="doxa-marketing pt-20"><JanuaryCampaign/><div className="doxa-section py-16"><h2 className="doxa-display text-5xl">Start with clarity.</h2><p className="mt-4 max-w-2xl text-lg text-stone-600">Tell us where you want your business to go. We will discuss the right next step and confirm scope, availability and pricing before work begins.</p><Link to="/business-solutions" className="doxa-text-link mt-6">Explore business growth solutions <ArrowUpRight size={16}/></Link></div></div>;
}
export default function ServicePage({path}:{path:ServicePath}){
  const service=servicePages[path];
  return <div className="doxa-marketing">
    <section className="bg-[#FAFAF9] pt-32 pb-20"><div className="doxa-section grid lg:grid-cols-[1fr_0.55fr] gap-12 items-end">
      <div><p className="doxa-eyebrow text-[#A07830] mb-5">{service.group}</p><h1 className="doxa-display text-6xl lg:text-8xl leading-[0.94] tracking-tight">{service.title}</h1><p className="text-lg lg:text-xl text-stone-600 leading-relaxed mt-6 max-w-2xl">{service.desc}</p><Link to={'/booking?type='+service.book} className="doxa-primary mt-8">{service.action} <ArrowUpRight size={18}/></Link></div>
      <div>{(path==="digital-solutions"||path==="automation")?<figure className="mb-5"><CinematicVisual film={editorialFilms.digital} className="w-full aspect-[16/9]" priority/><FilmCredit film={editorialFilms.digital} className="mt-2 text-stone-500"/></figure>:<EditorialPhotoPanel photo={servicePhotos[path]} imageClassName="aspect-[16/9]" className="mb-5"/>}<div className="bg-[#F0EDE8] p-8"><h2 className="doxa-display text-3xl mb-4">How we can help</h2>{service.focus.map(f=><p key={f} className="border-t border-stone-300 py-4 leading-relaxed text-stone-700">{f}</p>)}</div></div>
    </div></section>
    {path==='business-solutions' && <><BusinessGrowth/><ClaritySprint/></>}
    <section className="bg-white border-t border-stone-200 py-14"><div className="doxa-section"><h2 className="doxa-display text-4xl mb-5">Explore related expertise</h2><div className="flex flex-wrap gap-5">{service.related.map(([name,target])=><Link key={target} to={'/'+target} className="doxa-text-link">{name} <ArrowUpRight size={16}/></Link>)}</div></div></section>
  </div>;
}
