import { MapPin, Mail, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <section className="space-y-10 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Contact</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-dark sm:text-4xl">
          Let’s build your next website, app, or software product together.
        </h1>
        <p className="mt-6 text-base leading-8 text-slate-600">
          Reach out with your project details and we’ll respond with an estimated timeline and plan.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />

        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Office</p>
            <p className="mt-4 text-lg font-semibold text-brand-dark">Sydney, Australia</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">123 Digital Avenue<br />Suite 400</p>
          </div>

          <div className="space-y-5 text-slate-600">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-50 p-4">
              <MapPin size={20} className="text-brand-teal" />
              <span>123 Digital Avenue, Sydney, AU</span>
            </div>
            <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-50 p-4">
              <Mail size={20} className="text-brand-teal" />
              <a href="mailto:hello@absoftwarestudio.com" className="text-slate-700 transition hover:text-brand-dark">hello@absoftwarestudio.com</a>
            </div>
            <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-50 p-4">
              <Phone size={20} className="text-brand-teal" />
              <a href="tel:+918289001780" className="text-slate-700 transition hover:text-brand-dark">Call us</a>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
            <h2 className="text-base font-semibold text-brand-dark">Office hours</h2>
            <p className="mt-3 leading-7">Mon - Fri: 9:00 AM - 6:00 PM</p>
            <p className="leading-7">Sat - Sun: Closed</p>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
            <h2 className="text-base font-semibold text-brand-dark">Map</h2>
            <div className="mt-4 h-56 rounded-3xl bg-slate-100" aria-label="Map placeholder" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
