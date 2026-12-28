import { useParams, Link } from 'react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { editorialProjects } from '../../data/editorialProjects';
import Casestudy from './Casestudy';
import { ProjectVisual } from '../../components/editorial/EditorialVisual';
import { projectVisuals } from '../../data/editorialVisuals';

export default function EditorialCaseStudy() {
  const {slug}=useParams();
  const p=editorialProjects.find(item=>item.slug===slug);
  if (!p) return <Casestudy />;
  return <article className="doxa-marketing bg-[#FAFAF9] pt-28 lg:pt-36 pb-20">
    <div className="doxa-section">
      <Link to="/projects" className="doxa-text-link mb-8"><ArrowLeft size={18}/> Back to projects</Link>
      <p className="doxa-eyebrow text-[#A07830] mb-5">{p.category}</p>
      <div className="grid lg:grid-cols-[1fr_0.3fr] gap-8 items-center border-b border-stone-300 pb-10">
        <div><p className="text-base font-semibold mb-3">{p.name}</p><h1 className="doxa-display text-5xl lg:text-7xl leading-[0.98] tracking-tight">{p.title}</h1></div>
        {p.image && <img className="w-40 h-40 lg:w-52 lg:h-52 object-contain bg-white p-5 border border-stone-200" src={p.image} alt={p.name+' project logo'}/>}
      </div>
      {projectVisuals[p.slug] && <div className="pt-8 lg:pt-12"><ProjectVisual slug={p.slug} detail/></div>}
      <div className="grid lg:grid-cols-[1fr_0.55fr] gap-10 py-12">
        <div className="space-y-10"><section><h2 className="doxa-display text-4xl mb-3">The context &amp; challenge</h2><p className="text-lg text-stone-600 leading-relaxed">{p.context}</p></section><section><h2 className="doxa-display text-4xl mb-3">The thinking</h2><p className="text-lg text-stone-600 leading-relaxed">{p.approach}</p></section></div>
        <aside className="bg-[#F0EDE8] p-8 self-start"><h2 className="doxa-display text-3xl mb-4">The work</h2><ul className="space-y-4">{p.work.map(w=><li key={w} className="border-b border-stone-300 pb-3 text-stone-700">{w}</li>)}</ul><h3 className="doxa-display text-2xl mt-6 mb-2">Project status</h3><p className="text-sm text-stone-600">{p.status}</p></aside>
      </div>
      <Link to="/booking?type=intro" className="doxa-primary">Discuss your project <ArrowUpRight size={18}/></Link>
    </div>
  </article>;
}
