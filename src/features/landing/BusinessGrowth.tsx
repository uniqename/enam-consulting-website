import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { editorialPhotos } from '../../data/editorialVisuals';
import { EditorialPhotoPanel } from '../../components/editorial/EditorialVisual';

const solutions = [
  { title: 'Strategy & Growth', description: 'Business clarity, planning and operational improvement. Define the right priorities and turn them into a practical roadmap.', to: '/business-solutions', label: 'Explore strategy' },
  { title: 'Digital Solutions', description: 'Websites, customer experiences, booking and connected platforms that make it easier for people to do business with you.', to: '/digital-solutions', label: 'Explore digital solutions' },
  { title: 'AI & Automation', description: 'Practical technology that simplifies everyday work, connects tools and frees up time for what matters.', to: '/automation', label: 'Explore automation' },
  { title: 'Product & Software', description: 'From an idea to a meaningful digital product: discovery, prioritization, MVP delivery and ongoing support.', to: '/booking?type=mvp', label: 'Explore product development' },
  { title: 'Creative & Communication', description: 'Help your business communicate its value through clear messaging, visual content and promotional materials.', to: '/creative-studio', label: 'Explore creative services' },
];
export default function BusinessGrowth() {
  return (
    <section id="services" className="bg-white py-16 lg:py-24 border-y border-stone-200">
      <div className="doxa-section">
        <p className="doxa-eyebrow text-[#A07830] mb-4">Our practice</p>
        <div className="grid md:grid-cols-[1fr_0.55fr] gap-6 items-end mb-12">
          <h2 className="doxa-display text-5xl lg:text-7xl tracking-tight text-stone-900 leading-[0.98]">Better businesses are built intentionally.</h2>
          <p className="text-stone-600 leading-relaxed text-lg">Good strategy. Better systems. Stronger businesses. Practical solutions for organizations ready to grow.</p>
        </div>
        <EditorialPhotoPanel photo={editorialPhotos.staircase} className="mb-10 lg:mb-12" imageClassName="aspect-[16/8] lg:aspect-[3.2/1] object-[center_55%]"/>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-stone-200">
          {solutions.map((service) => (
            <article key={service.title} className="group border-b border-stone-200 p-6 md:p-8 flex min-h-56 flex-col gap-4">
  
              <h3 className="doxa-display text-3xl lg:text-4xl text-stone-900 leading-tight">{service.title}</h3>
              <p className="leading-relaxed text-stone-600 grow">{service.description}</p>
              {service.to.startsWith('/#') ? <a href={service.to} className="doxa-text-link">{service.label} <ArrowUpRight size={16} /></a> : <Link to={service.to} className="doxa-text-link">{service.label} <ArrowUpRight size={16} /></Link>}
            </article>
          ))}
          <aside className="flex flex-col justify-center bg-[#F0EDE8] border-b border-stone-200 p-6 md:p-8">
            <h3 className="doxa-display text-3xl lg:text-4xl text-stone-900 leading-tight">Not sure where to begin?</h3>
            <p className="text-stone-600 leading-relaxed mt-3 mb-6">Start with a conversation about your goals, not a technology purchase.</p>
            <Link to="/booking?type=intro" className="doxa-text-link">Book a discovery call <ArrowUpRight size={16} /></Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
