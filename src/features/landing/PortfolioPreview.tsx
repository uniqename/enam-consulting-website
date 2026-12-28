import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  { slug:'enterprise-grc', name:'Enterprise GRC transformation', tag:'Enterprise product leadership', title:'Transforming complex risk operations.', desc:'Financial services · Governance · Product strategy', image:'/assets/images/comerica.png' },
  { slug:'homelinkgh', name:'HomeLinkGH', tag:'Marketplace & digital innovation', title:'Connecting people. Creating opportunities.', desc:'A digital marketplace designed to connect customers and service professionals in Ghana.', image:'/assets/images/homelinkgh_logo.png' },
  { slug:'columbus-ewe-habobor', name:'Columbus Ewe Habobor', tag:'Governance & community technology', title:'Building stronger communities through better systems.', desc:'A connected platform for membership, administration and organizational governance.' },
  { slug:'lending-well', name:'Lending Well', tag:'Financial technology', title:'Making personal lending easier to manage.', desc:'A digital experience for personal lending and payment administration.' },
  { slug:'beacon', name:'Beacon of New Beginnings', tag:'Human-centered technology', title:'Technology with a greater purpose.', desc:'Digital tools designed around access to support and community resources.', image:'/assets/images/beacon_logo.png' },
  { slug:'mawuli', name:'Mawuli Hair Braid & Beauty', tag:'Small business growth', title:'Building a distinctive digital presence.', desc:'Brand and digital business solutions for a service-based business.' },
  { slug:'faithklinik', name:'Faith Klinik Ministries', tag:'Organizational systems', title:'Connecting ministry and community.', desc:'A unified digital experience designed to support ministry operations and member engagement.', image:'/assets/images/faithklinik-icon.png' },
];

export default function PortfolioPreview() {
  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-[#FAFAF9] border-t border-stone-200">
      <div className="doxa-section">
        <p className="doxa-eyebrow text-[#A07830] mb-3">The Doxa portfolio</p>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div><h2 className="doxa-display text-5xl lg:text-7xl tracking-tight leading-[0.98]">The work behind the words.</h2><p className="text-stone-600 text-lg mt-4">Selected work across business, technology and community transformation.</p></div>
          <Link to="/projects" className="doxa-text-link self-start md:self-end">View all projects <ArrowUpRight size={18}/></Link>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
          {projects.slice(0,2).map((p) => (
            <article key={p.slug} className="group flex flex-col gap-0 border-t border-stone-300 pt-6">
              {p.image && <div className="bg-[#F0EDE8] w-full aspect-[2.1/1] flex items-center justify-center px-12 py-10 mb-6 overflow-hidden"><img src={p.image} alt={p.name+' project logo'} className="max-w-[48%] max-h-full object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" /></div>}
              <div>
                <p className="doxa-eyebrow text-[#A07830]">{p.tag}</p>
                <p className="mt-4 text-sm font-semibold text-stone-800">{p.name}</p>
                <h3 className="doxa-display text-3xl lg:text-4xl leading-tight mt-2">{p.title}</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">{p.desc}</p>
                <Link to={'/work/'+p.slug} className="doxa-text-link mt-5">Explore project <ArrowUpRight size={16}/></Link>
              </div>

            </article>
          ))}
        </div>
        <div className="mt-14 border-t border-stone-300">
          {projects.slice(2).map(p=>(
            <article key={p.slug} className="grid sm:grid-cols-[0.65fr_1fr_auto] gap-4 lg:gap-10 items-center border-b border-stone-300 py-7">
              <div className="flex items-center gap-4">
                {p.image && <img src={p.image} alt="" loading="lazy" className="w-12 h-12 object-contain"/>}
                <div><p className="doxa-eyebrow text-[#A07830]">{p.tag}</p><p className="text-sm font-semibold mt-2">{p.name}</p></div>
              </div>
              <div><h3 className="doxa-display text-3xl leading-tight">{p.title}</h3><p className="text-sm text-stone-600 mt-2">{p.desc}</p></div>
              <Link to={'/work/'+p.slug} className="doxa-text-link whitespace-nowrap">Explore project <ArrowUpRight size={16}/></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
