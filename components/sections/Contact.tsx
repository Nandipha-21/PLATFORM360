// components/sections/Contact.tsx
'use client';
import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;

const SERVICES_OF_INTEREST = [
  'Software Engineering',
  'DevOps and Cloud',
  'Endpoint and Workplace',
  'Digital and Marketing',
  'Technology Advisory',
  'Not sure yet',
];

export default function Contact() {
  const [state, setState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const consent = data.get('consent');

    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = 'Please enter a valid email address.';
    if (message.length < 20)
      nextErrors.message = 'Please describe your enquiry (minimum 20 characters).';
    if (!consent) nextErrors.consent = 'Please accept the privacy notice.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setState('error');
      return;
    }

    setState('submitting');

    try {
      // Replace this endpoint with a real handler (Formspree, your API route, etc.)
      const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

      if (!endpoint) {
        // No endpoint configured — surface a clear error rather than
        // pretending the message was sent.
        setErrors({
          message:
            'Contact form is not yet configured. Please email hello@platform360.co.za directly.',
        });
        setState('error');
        return;
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });

      if (!res.ok) throw new Error('Submission failed');

      setState('success');
      form.reset();
    } catch {
      setErrors({
        message:
          'Something went wrong. Please try again or email hello@platform360.co.za.',
      });
      setState('error');
    }
  }

  return (
    <section id="contact" className="relative w-full bg-night py-32 text-night-soft md:py-48">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[1fr_1.2fr] md:gap-20 lg:gap-28">
          {/* Left: heading + intro */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="label text-night-soft/40">Contact</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
                Start a conversation.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-12 space-y-6 text-sm text-night-soft/60 md:mt-16 md:text-base"
            >
              <div>
                <p className="label mb-2 text-night-soft/40">Email</p>
                <a
                  href="mailto:hello@platform360.co.za"
                  className="link-underline text-night-soft hover:text-white"
                >
                  hello@platform360.co.za
                </a>
              </div>
              <div>
                <p className="label mb-2 text-night-soft/40">Phone</p>
                <p>+27 (0) 00 000 0000</p>
              </div>
              <div>
                <p className="label mb-2 text-night-soft/40">Location</p>
                <p>Johannesburg, South Africa</p>
              </div>
            </motion.div>
          </div>

          {/* Right: the form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
          >
            <Field
              label="Name"
              name="name"
              type="text"
              autoComplete="name"
              error={errors.name}
              required
            />
            <Field
              label="Business email"
              name="email"
              type="email"
              autoComplete="email"
              error={errors.email}
              required
            />
            <Field
              label="Company"
              name="company"
              type="text"
              autoComplete="organization"
            />

            <FieldSelect
              label="Service of interest"
              name="service"
              options={SERVICES_OF_INTEREST}
            />

            <FieldTextarea
              label="Project or challenge"
              name="message"
              rows={5}
              error={errors.message}
              required
            />

            <Field
              label="Budget range (optional)"
              name="budget"
              type="text"
              placeholder="e.g. R50k – R150k"
            />

            {/* Consent */}
            <label className="mt-2 flex items-start gap-3 text-sm text-night-soft/70">
              <input
                type="checkbox"
                name="consent"
                className="mt-1 h-4 w-4 accent-white"
              />
              <span>
                I agree to PLATFORM360 processing the information provided
                to respond to my enquiry. See the{' '}
                <a href="/privacy" className="link-underline">
                  privacy policy
                </a>
                .
              </span>
            </label>
            {errors.consent && (
              <p className="-mt-3 text-xs text-red-400">{errors.consent}</p>
            )}

            {/* Submit */}
            <div className="mt-4 flex flex-col gap-4">
              <button
                type="submit"
                disabled={state === 'submitting'}
                className="group inline-flex w-fit items-center gap-3 border border-night-soft/30 px-6 py-3 text-xs uppercase tracking-[0.25em] text-night-soft transition-colors hover:border-night-soft disabled:cursor-not-allowed disabled:opacity-50"
              >
                {state === 'submitting' ? 'Sending…' : 'Send enquiry'}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              {state === 'success' && (
                <p className="text-sm text-night-soft/70">
                  Thank you. We&rsquo;ll be in touch shortly.
                </p>
              )}
              {state === 'error' && errors.message && (
                <p className="text-sm text-red-400">{errors.message}</p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

/* ---------- Form primitives ---------- */

function Field({
  label,
  name,
  type,
  error,
  required,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="label text-night-soft/40">
        {label}
        {required && <span aria-hidden className="ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="border-b border-night-soft/20 bg-transparent py-3 text-base text-night-soft outline-none transition-colors placeholder:text-night-soft/30 focus:border-night-soft"
      />
      {error && (
        <p id={`${name}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function FieldSelect({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="label text-night-soft/40">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="border-b border-night-soft/20 bg-transparent py-3 text-base text-night-soft outline-none transition-colors focus:border-night-soft"
        defaultValue=""
      >
        <option value="" disabled>
          Select a service
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-night text-night-soft">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function FieldTextarea({
  label,
  name,
  rows,
  error,
  required,
}: {
  label: string;
  name: string;
  rows: number;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="label text-night-soft/40">
        {label}
        {required && <span aria-hidden className="ml-1">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="border-b border-night-soft/20 bg-transparent py-3 text-base text-night-soft outline-none transition-colors focus:border-night-soft"
      />
      {error && (
        <p id={`${name}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}