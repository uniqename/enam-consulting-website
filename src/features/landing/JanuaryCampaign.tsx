import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { editorialPhotos } from '../../data/editorialVisuals';
import { PhotoCredit } from '../../components/editorial/EditorialVisual';
export default function JanuaryCampaign() {
  return (
    <section id="campaign" className="bg-[#1C1917] text-[#FAFAF9] py-16 lg:py-24">
      <div className="doxa-section grid lg:grid-cols-[1fr_0.8fr] gap-10 lg:gap-20">
        <div><p className="doxa-eyebrow text-[#D3B77B] mb-6">The Growth Edition · January 2027</p>
          <h1 className="doxa-display text-6xl lg:text-8xl leading-[0.9] tracking-tight">A year of <span className="italic text-[#D3B77B]">intentional</span> growth.</h1>
          <p className="mt-6 text-xl text-stone-300">Better decisions. Better systems. Better business.</p>
          <figure className="mt-8"><img src={editorialPhotos.staircase.src} alt={editorialPhotos.staircase.alt} className="block w-full aspect-[16/9] object-cover" loading="lazy" decoding="async"/><PhotoCredit photo={editorialPhotos.staircase} className="mt-2 text-stone-300"/></figure>
        </div>
        <div className="border-t border-stone-600">
          {[['Find your direction','Business Clarity Session','$149'],['Build your digital presence','Website solutions','From $499'],['Simplify your operations','Business automation','From $750']].map(([title,desc,price])=>(<div key={title} className="border-b border-stone-600 flex justify-between items-start gap-4 py-6"><div><h3 className="doxa-display text-3xl">{title}</h3><p className="text-stone-300 text-sm mt-1">{desc}</p></div><span className="text-[#D3B77B] font-medium text-sm shrink-0 pt-2">{price}</span></div>))}
          <p className="text-xs leading-relaxed text-stone-400 mt-4">Introductory offers subject to agreed scope. Hosting, third-party costs and ongoing support quoted separately. Request an inquiry to confirm availability and fees.</p>
          <Link to="/booking?type=intro" className="inline-flex items-center gap-2 border-b border-[#D3B77B] pb-2 mt-7 text-[#FAFAF9] font-medium">Start your growth journey <ArrowUpRight size={18}/></Link>
        </div>
      </div>
    </section>
  );
}
