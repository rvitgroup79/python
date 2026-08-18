import { ArrowRight, Mail, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const serviceOptions = [
  'E-commerce',
  'CMS & Websites',
  'Custom Development',
  'CRM',
  'Digital Marketing',
  'Email Marketing',
  'Other',
];

function ContactForm() {
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const answer = String(data.get('verification') || '').trim();
    if (answer !== '7') {
      setError('Please answer the verification question correctly (5 + 2).');
      return;
    }
    setError('');
    setLoading(true);

    const payload = {
      name: String(data.get('name') || '').trim(),
      company: String(data.get('company') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      serviceRequired: String(data.get('serviceRequired') || '').trim(),
      message: String(data.get('message') || '').trim(),
      domain: 'absoftwarestudio.com',
      submittedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch('https://api.workflowworks.com/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSent(true);
      } else {
        setError('Submission failed. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full bg-brand-amber/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-brand-amber">
              Contact us
            </div>
            <div className="space-y-5">
              <h2 className="text-4xl font-semibold tracking-tight text-brand-dark sm:text-5xl">
                Let’s build something <span className="bg-gradient-to-r from-brand-amber to-brand-gold bg-clip-text text-transparent">great together</span>
              </h2>
              <p className="max-w-xl text-base leading-8 text-slate-600">
                Tell us about your project and you’ll hear back within one business day with ideas and a clear next step. No pressure, no jargon.
              </p>
            </div>

            <div className="space-y-4 rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-sm">
              <div className="flex items-center gap-4 rounded-3xl bg-slate-50 px-4 py-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-amber/10 text-brand-amber">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-dark">hello@absoftwarestudio.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-3xl bg-slate-50 px-4 py-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-amber/10 text-brand-amber">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-dark">Chat on WhatsApp</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-3xl bg-slate-50 px-4 py-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-amber/10 text-brand-amber">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-dark">Call us</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[40px] border border-slate-200 bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] sm:p-10">
            <form className="grid gap-6" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-3 block text-sm font-semibold text-slate-700">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    type="text"
                    placeholder="Jane Doe"
                    className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="mb-3 block text-sm font-semibold text-slate-700">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    required
                    type="text"
                    placeholder="Company name"
                    className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-3 block text-sm font-semibold text-slate-700">
                    Email (optional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@company.com"
                    className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-3 block text-sm font-semibold text-slate-700">
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="serviceRequired" className="mb-3 block text-sm font-semibold text-slate-700">
                  Service required
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  required
                  defaultValue=""
                  className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20 appearance-none"
                >
                  <option value="" disabled>Select a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-3 block text-sm font-semibold text-slate-700">
                  How can we help?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20"
                />
              </div>

              <div>
                <label htmlFor="verification" className="mb-3 block text-sm font-semibold text-slate-700">
                  Verification — what is 5 + 2?
                </label>
                <input
                  id="verification"
                  name="verification"
                  required
                  type="text"
                  placeholder="Answer"
                  className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-amber focus:ring-2 focus:ring-brand-amber/20"
                />
              </div>
              {error && (
                <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
              )}

              {sent ? (
                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-4 text-sm font-medium text-emerald-700">
                  <CheckCircle2 size={20} className="flex-shrink-0" />
                  Thanks! We've received your message and will get back to you within one business day.
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/20 transition hover:opacity-95"
                >
                  {loading ? 'Sending…' : 'Send message'}
                  <ArrowRight size={18} />
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
