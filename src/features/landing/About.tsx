import { Link } from 'react-router';
import { Linkedin, ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-y border-stone-200">
      <div className="doxa-section grid md:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 items-center">
        <figure className="max-w-lg bg-[#F0EDE8] p-3 sm:p-5">
          <img src="/assets/images/enam-headshot.jpg" alt="Enam Egyir" className="w-full aspect-[4/5] object-cover object-top" loading="lazy"/>
        </figure>
        <div>
          <p className="doxa-eyebrow text-[#A07830] mb-4">A note from our founder</p>
          <h2 className="doxa-display text-5xl lg:text-6xl leading-[0.98] tracking-tight">Good technology begins with understanding people.</h2>
          <p className="mt-6 text-lg leading-relaxed text-stone-600">My experience across enterprise technology, product leadership and financial services has taught me that meaningful transformation begins with understanding the problem, not simply choosing a solution. Through Doxa, I bring that experience to businesses and organizations looking to grow, innovate and operate with greater clarity.</p>
          <blockquote className="mt-6 border-l-2 border-[#A07830] pl-5 doxa-display text-2xl italic text-emerald-800">I bring clarity to complexity and turn ambition into outcomes that actually deliver.</blockquote>
          <p className="mt-8 doxa-display text-3xl">Enam Egyir</p><p className="text-sm text-stone-600">Founder &amp; Principal Consultant · MS Data Science</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link to="/education" className="doxa-text-link">Qualifications <ArrowUpRight size={16}/></Link>
            <a href="https://www.linkedin.com/in/enamegyir/" rel="noopener noreferrer" target="_blank" className="doxa-text-link"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </div>
    </section>
  );
}
