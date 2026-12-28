import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { editorialPhotos } from '../../data/editorialVisuals';
import { PhotoCredit } from '../../components/editorial/EditorialVisual';

const Hero = () => (
  <section id="hero" className="doxa-hero relative w-full bg-[#FAFAF9] pt-24 lg:pt-32 pb-14 lg:pb-20">
    <div className="doxa-section grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-7 lg:gap-16">
      <div className="max-w-3xl">
        <p className="doxa-eyebrow mb-5 text-[#A07830]">Business Growth Solutions</p>
        <h1 className="doxa-display text-[clamp(3.7rem,6.8vw,6.9rem)] leading-[0.91] tracking-[-0.045em] text-stone-900">
          Bringing clarity <span className="block italic font-normal text-emerald-800">to complexity.</span>
        </h1>
        <p className="mt-7 text-lg sm:text-xl leading-relaxed text-stone-600 max-w-[35rem]">
          We help businesses grow through thoughtful strategy, better systems and technology that delivers meaningful results.
        </p>
        <div className="mt-7 flex flex-wrap gap-2 items-center">
          <a href="/#services" className="doxa-primary">Explore our solutions <ArrowUpRight size={18} /></a>
          <Link to="/booking?type=intro" className="doxa-secondary">Let’s talk</Link>
        </div>
        <dl className="mt-8 hidden lg:flex border-t border-stone-300 pt-5 flex-wrap gap-x-8 gap-y-4 text-stone-700">
          <div><dt className="doxa-display text-2xl text-stone-900">10+ years</dt><dd className="text-xs">Enterprise delivery</dd></div>
          <div><dt className="doxa-display text-2xl text-stone-900">MS</dt><dd className="text-xs">Data Science</dd></div>
          <div><dt className="doxa-display text-2xl text-stone-900">0→1</dt><dd className="text-xs">Product development</dd></div>
        </dl>
      </div>
      <figure className="min-w-0">
        <div className="bg-[#F0EDE8] p-2 sm:p-3 border border-[#A07830]/25">
          <img src={editorialPhotos.meeting.src} alt={editorialPhotos.meeting.alt} className="block w-full aspect-[4/3] lg:aspect-[5/4] object-cover" fetchPriority="high" decoding="async" />
        </div>
        <div className="border-b border-stone-300 flex flex-wrap justify-between gap-x-6 gap-y-2 pt-4 pb-3 text-sm text-stone-600">
          <span>Strategy / Design / Technology</span><span>Ohio · Working globally</span>
        </div>
        <PhotoCredit photo={editorialPhotos.meeting} className="text-stone-500 mt-2" /><p className="text-[11px] text-stone-500 mt-1">Illustrative meeting space.</p>
      </figure>
        <dl className="mt-0 lg:hidden border-t border-stone-300 pt-5 flex flex-wrap justify-between gap-x-4 gap-y-4 text-stone-700">
          <div><dt className="doxa-display text-2xl text-stone-900">10+ years</dt><dd className="text-xs">Enterprise delivery</dd></div>
          <div><dt className="doxa-display text-2xl text-stone-900">MS</dt><dd className="text-xs">Data Science</dd></div>
          <div><dt className="doxa-display text-2xl text-stone-900">0→1</dt><dd className="text-xs">Product development</dd></div>
        </dl>
    </div>
  </section>
);
export default Hero;
