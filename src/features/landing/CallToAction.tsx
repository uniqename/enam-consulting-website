import { Link } from 'react-router';

const CallToAction = () => {
  return (
    <section className="py-24 bg-[#203E34] text-white relative overflow-hidden w-full">

      <div className="w-full px-6 max-w-5xl mx-auto text-center relative z-10">
        <h2 className="doxa-display text-5xl md:text-7xl mb-8 tracking-tight">Let's Build Something Great.</h2>
        <p className="text-xl md:text-2xl text-stone-300 mb-12 leading-relaxed max-w-3xl mx-auto">
          Whether you need a stronger digital presence, simpler business systems or specialized enterprise advisory, we help you find the next practical step.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link
            to="/booking"
            className="px-8 py-4 bg-[#FAFAF9] text-[#203E34] font-semibold hover:bg-[#F0EDE8] transition-colors"
          >
            Start Your Project
          </Link>
          <a
            href="mailto:ename@doxaandco.co"
            className="px-8 py-4 bg-transparent border border-[#A69F8D] text-white font-semibold hover:bg-[#284E41] transition-colors"
          >
            Email us
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;