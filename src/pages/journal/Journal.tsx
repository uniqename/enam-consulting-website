import { Link, useParams } from 'react-router';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { journalArticles } from '../../data/journal';
import { editorialPhotos } from '../../data/editorialVisuals';
import { EditorialPhotoPanel } from '../../components/editorial/EditorialVisual';
const journalImages=[editorialPhotos.journal,editorialPhotos.digital,editorialPhotos.innovation];

export function JournalCards() {
  return <div className="grid gap-8 md:grid-cols-3">{journalArticles.map((a,i)=>(
    <article key={a.slug} className="border-t border-stone-300 pt-6 flex flex-col">
      <EditorialPhotoPanel photo={journalImages[i]} imageClassName="aspect-[3/2]" className="mb-5"/>
      <p className="doxa-eyebrow text-[#A07830]">{a.category}</p>
      <h3 className="doxa-display text-3xl lg:text-4xl leading-tight mt-3">{a.title}</h3>
      <p className="text-stone-600 mt-3 mb-5 grow leading-relaxed">{a.summary}</p>
      <Link to={'/journal/'+a.slug} className="doxa-text-link">Read article <ArrowUpRight size={16}/></Link>
    </article>
  ))}</div>;
}
export function JournalPreview() {
  return <section id="journal" className="py-16 lg:py-24 bg-[#FAFAF9]"><div className="doxa-section">
    <div className="flex flex-wrap justify-between items-end gap-5 mb-10"><div><p className="doxa-eyebrow text-[#A07830] mb-3">Perspectives &amp; ideas</p><h2 className="doxa-display text-5xl lg:text-7xl tracking-tight">The Doxa Journal.</h2></div><Link to="/journal" className="doxa-text-link">Explore the Journal <ArrowUpRight size={16}/></Link></div><JournalCards/>
  </div></section>;
}
export default function Journal() {
  const {slug} = useParams();
  const article=journalArticles.find(a=>a.slug===slug);
  if (slug && !article) return <main className="doxa-section pt-32 pb-20"><h1 className="doxa-display text-5xl">Article not found</h1><Link to="/journal" className="doxa-text-link mt-5">Back to the Journal</Link></main>;
  if (article) return <article className="max-w-3xl mx-auto px-6 pt-32 pb-20">
    <Link to="/journal" className="doxa-text-link mb-8"><ArrowLeft size={16}/> The Doxa Journal</Link><p className="doxa-eyebrow text-[#A07830] mb-4">{article.category}</p><h1 className="doxa-display text-5xl md:text-7xl leading-[0.98] tracking-tight">{article.title}</h1>
    <EditorialPhotoPanel photo={journalImages[journalArticles.indexOf(article)]} className="mt-8" imageClassName="aspect-[16/9]"/>
    <p className="my-8 text-xl text-stone-600 leading-relaxed">{article.summary}</p><div className="border-t border-stone-300 space-y-6 pt-8 text-lg leading-relaxed text-stone-700">{article.paragraphs.map(p=><p key={p}>{p}</p>)}</div>
    <Link to="/journal" className="doxa-text-link mt-10"><ArrowLeft size={16}/> More insights</Link>
  </article>;
  return <section className="doxa-section pt-32 pb-20"><p className="doxa-eyebrow text-[#A07830] mb-4">Perspectives &amp; ideas</p><h1 className="doxa-display text-5xl lg:text-7xl tracking-tight">The Doxa Journal.</h1><p className="text-lg text-stone-600 mt-4 mb-12">Thoughtful perspectives on business growth, product leadership and responsible innovation.</p><JournalCards/></section>;
}
