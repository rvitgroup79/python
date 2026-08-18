import { useState } from 'react';

const serviceOptions = [
  'E-commerce',
  'AI & Automation',
  'Custom Software',
  'CRM & ERP',
  'Mobile App',
  'CMS & Websites',
  'Search & Demand',
  'Lifecycle Email',
  'Not sure yet'
];

const channels = [
  { label: 'Email', value: 'hello@absoftwarestudio.com', href: 'mailto:hello@absoftwarestudio.com' },
  { label: 'WhatsApp', value: '+91 82890 01780', href: 'https://wa.me/918289001780' },
  { label: 'Phone', value: '+91 82890 01780', href: 'tel:+918289001780' }
];

// Same submission endpoint and anti-spam check as the previous form — only the
// surface around it changed.
const ENDPOINT = 'https://api.workflowworks.com/api/submit';

function Field({ label, children, span = false }) {
  return (
    <label className={`block ${span ? 'sm:col-span-2' : ''}`}>
      <span className="b-label text-paper/50">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  'mt-2.5 w-full border-2 border-paper/30 bg-transparent px-4 py-3.5 text-[15px] font-medium text-paper placeholder:text-paper/30 focus:border-volt focus:outline-none focus:ring-0';

function ContactBrutal() {
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    if (String(data.get('verification') || '').trim() !== '7') {
      setError('Verification failed — 5 + 2 = 7.');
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
      submittedAt: new Date().toISOString()
    };

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) setSent(true);
      else setError('Submission failed. Try again, or email us directly.');
    } catch (err) {
      setError('Network error. Try again, or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="b-grid-light border-b-2 border-ink bg-ink">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid lg:grid-cols-[1fr_1.1fr]">
          {/* Pitch */}
          <div className="border-paper/25 px-5 py-16 sm:px-8 lg:border-r-2 xl:px-12">
            <p className="b-label text-volt">[ 08 / START ]</p>
            <h2 className="b-display mt-5 text-6xl leading-[0.86] text-paper sm:text-7xl lg:text-[5.5rem]">
              Tell us
              <br />
              what's
              <br />
              <span className="text-volt">broken.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-8 text-paper/70">
              Or what's next. Either way you get a straight answer within one
              business day — a scope, a number and a date, or an honest no.
            </p>

            <div className="mt-12 grid gap-px border-2 border-paper/25 bg-paper/25">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 bg-ink px-5 py-5 transition-colors hover:bg-volt"
                >
                  <span className="b-label text-paper/50 transition-colors group-hover:text-ink/60">
                    {c.label}
                  </span>
                  <span className="text-[15px] font-bold text-paper transition-colors group-hover:text-ink">
                    {c.value}
                  </span>
                </a>
              ))}
            </div>

            <p className="b-label mt-8 text-paper/40">
              Mon–Fri · replies within 1 business day · NDA on request
            </p>
          </div>

          {/* Form */}
          <div className="px-5 py-16 sm:px-8 xl:px-12">
            {sent ? (
              <div className="border-2 border-volt bg-volt px-8 py-14 text-center">
                <p className="b-display text-5xl leading-none text-ink">Got it.</p>
                <p className="mt-6 text-base leading-8 text-ink/80">
                  Your brief is in. Someone from the delivery team — not a sales
                  desk — will come back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
                <Field label="Name *">
                  <input name="name" required className={inputClass} placeholder="Jane Doe" />
                </Field>
                <Field label="Company">
                  <input name="company" className={inputClass} placeholder="Acme Inc" />
                </Field>
                <Field label="Email *">
                  <input
                    type="email"
                    name="email"
                    required
                    className={inputClass}
                    placeholder="jane@acme.com"
                  />
                </Field>
                <Field label="Phone">
                  <input name="phone" className={inputClass} placeholder="+1 555 000 0000" />
                </Field>

                <Field label="What do you need?" span>
                  <select name="serviceRequired" className={inputClass} defaultValue="">
                    <option value="" disabled className="text-ink">
                      Select one
                    </option>
                    {serviceOptions.map((o) => (
                      <option key={o} value={o} className="text-ink">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="The brief *" span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className={inputClass}
                    placeholder="What exists today, what should exist, and when you need it."
                  />
                </Field>

                <Field label="Human check — 5 + 2 = ?">
                  <input
                    name="verification"
                    required
                    inputMode="numeric"
                    className={inputClass}
                    placeholder="7"
                  />
                </Field>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="b-btn w-full border-volt bg-volt text-ink shadow-hard-paper hover:bg-paper hover:border-paper disabled:opacity-60"
                  >
                    {loading ? 'Sending…' : 'Send the brief →'}
                  </button>
                </div>

                {error && (
                  <p className="b-label border-2 border-blaze bg-blaze px-4 py-3 text-paper sm:col-span-2">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactBrutal;
