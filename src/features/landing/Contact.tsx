import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const services = [
  'Business Strategy & Growth',
  'Website & Digital Solutions',
  'Business Automation',
  'Creative & Communication',
  'Business Clarity Session',
  'Enterprise GRC Consulting',
  'MVP Development',
  'Fractional Product Owner',
  'AI Transformation Advisory',
  'General Inquiry',
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    setError('');
    try {
      if (data.get('bot-field')) return;
      const response = await fetch('/api/send-contact-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          company: data.get('company') || '',
          service: data.get('service') || 'General Inquiry',
          message: data.get('message'),
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) throw new Error('Delivery not confirmed');
      setSubmitted(true);
    } catch {
      setError('We could not confirm delivery. Your message is still here. Please try again or email us directly below.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-stone-50 w-full">
      <div className="w-full px-6 lg:px-16 max-w-3xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="doxa-display text-5xl lg:text-6xl text-stone-900 mb-4">Let’s talk about your next business challenge</h2>
          <p className="text-stone-500 text-lg">
            Tell me what you're working on. I'll respond within one business day.
          </p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 space-y-4"
          >
            <CheckCircle2 size={56} className="text-emerald-600 mx-auto" />
            <h3 className="text-2xl font-bold text-stone-900">Message Received</h3>
            <p className="text-stone-500">I'll be in touch within one business day at the email you provided.</p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="space-y-6 bg-white rounded-3xl p-10 shadow-sm border border-stone-100"
          >
            {/* Netlify hidden fields */}
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden"><input name="bot-field" aria-label="bot-field" /></p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-stone-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  id="contact-name" name="name"
                  required
                  placeholder="Jane Smith"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-stone-900 placeholder:text-stone-400"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-stone-700 mb-2">Email *</label>
                <input
                  type="email"
                  id="contact-email" name="email"
                  required
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-stone-900 placeholder:text-stone-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-company" className="block text-sm font-semibold text-stone-700 mb-2">Company</label>
                <input
                  type="text"
                  id="contact-company" name="company"
                  placeholder="Acme Corp"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-stone-900 placeholder:text-stone-400"
                />
              </div>
              <div>
                <label htmlFor="contact-service" className="block text-sm font-semibold text-stone-700 mb-2">I'm interested in *</label>
                <select
                  id="contact-service" name="service"
                  required
                  defaultValue=""
                  title="I'm interested in"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-stone-900 bg-white"
                >
                  <option value="" disabled>Select a service</option>
                  {services.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-stone-700 mb-2">Message *</label>
              <textarea
                id="contact-message" name="message"
                required
                rows={5}
                placeholder="Tell me about your project, challenge, or question..."
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-stone-900 placeholder:text-stone-400 resize-none"
              />
            </div>

            {error && <p role="alert" className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl p-4">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-stone-900 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all duration-200 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : <><Send size={18} /> Send Message</>}
            </button>

            <p className="text-center text-xs text-stone-400">
              Or email directly at{' '}
              <a href="mailto:ename@doxaandco.co" className="text-emerald-600 hover:underline">
                ename@doxaandco.co
              </a>
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
};

export default Contact;
