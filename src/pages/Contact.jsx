import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import PageIntro from '../components/ui/PageIntro';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import FloatingParticles from '../components/visuals/FloatingParticles';
import { profile } from '../data/portfolio';
import {
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  formatMailto,
  formatMessageText,
  validateContactField,
  validateContactForm,
} from '../lib/contactValidation';

const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '' };

const FIELD_IDS = {
  name: 'contact-name',
  email: 'contact-email',
  subject: 'contact-subject',
  message: 'contact-message',
};

function trimmedValues(values) {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };
}

function inputClasses(hasError) {
  return [
    'w-full rounded-2xl border bg-white/70 px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/35',
    'shadow-[inset_0_1px_2px_rgba(16,43,41,0.04)] transition duration-200 focus:bg-white focus:outline-none focus:ring-4',
    hasError
      ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/10'
      : 'border-line focus:border-sage focus:ring-sage/15',
  ].join(' ');
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [copied, setCopied] = useState('');
  const copyTimer = useRef(null);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const isSubmitting = status.state === 'submitting';
  const prepared = trimmedValues(values);
  const mailtoHref = formatMailto(prepared, profile.email);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    if (status.state !== 'idle') {
      setStatus({ state: 'idle', message: '' });
    }

    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: validateContactField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({ ...current, [name]: validateContactField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalidField = CONTACT_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      setStatus({ state: 'idle', message: '' });
      document.getElementById(FIELD_IDS[firstInvalidField])?.focus();
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({ state: 'ready', message: '' });
      return;
    }

    setStatus({ state: 'submitting', message: '' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...trimmedValues(values), submittedAt: new Date().toISOString() }),
      });

      if (!response.ok) throw new Error('Contact endpoint returned an error.');

      setStatus({ state: 'sent', message: 'Thank you — your message has been sent successfully.' });
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
    } catch {
      setStatus({
        state: 'error',
        message: 'Your message could not be sent right now. Please try again, or email Fatima directly.',
      });
    }
  };

  const copyText = async (text, key) => {
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (copyTimer.current) window.clearTimeout(copyTimer.current);

    if (success) {
      setCopied(key);
    } else {
      setCopied('error');
    }

    copyTimer.current = window.setTimeout(() => setCopied(''), 2400);
  };

  const hasError = (field) => Boolean(touched[field] && errors[field]);
  const errorProps = (field) =>
    hasError(field)
      ? {
          'aria-invalid': true,
          'aria-describedby': `${FIELD_IDS[field]}-error`,
        }
      : {};

  const fieldError = (field) =>
    hasError(field) ? (
      <p
        id={`${FIELD_IDS[field]}-error`}
        role="alert"
        className="mt-2 flex items-start gap-1.5 text-[13px] font-semibold leading-5 text-rose-700"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>{errors[field]}</span>
      </p>
    ) : null;

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        code="Contact"
        icon="mail"
        title={
          <>
            Let’s start a <em className="font-medium italic text-copper-dark">conversation.</em>
          </>
        }
        description="For research collaborations, Master’s opportunities or a question about my work, reach out by email, WhatsApp or the form below."
      />

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="aura-drift absolute -left-28 top-10 h-96 w-96 rounded-full bg-mist/80 blur-3xl" />
          <div className="aura-drift-slow absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-sand/70 blur-3xl" />
          <div className="float-soft-delayed absolute right-1/4 top-6 h-48 w-48 rounded-full bg-mint/15 blur-3xl" />
        </div>
        <FloatingParticles tone="light" count={10} />

        <Container className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* ── Contact details ─────────────────────────────────────── */}
            <Reveal className="lg:col-span-5">
              <div className="space-y-4">
                {/* Email */}
                <TiltCard
                  max={4}
                  className="flex items-start gap-4 rounded-[1.75rem] border border-line bg-cream p-5 shadow-card sm:p-6"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-copper-light shadow-card">
                    <Mail className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">Email</p>
                      <button
                        type="button"
                        onClick={() => copyText(profile.email, 'email')}
                        aria-label="Copy email address"
                        title="Copy email address"
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line bg-paper/70 px-3 text-[11px] font-extrabold text-ink/60 transition hover:border-copper/30 hover:text-copper-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
                      >
                        {copied === 'email' ? (
                          <Check className="h-3.5 w-3.5 text-sage" strokeWidth={2.4} aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        )}
                        <span>{copied === 'email' ? 'Copied' : copied === 'error' ? 'Failed' : 'Copy'}</span>
                      </button>
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block break-all rounded-sm text-[15px] font-extrabold text-ink transition-colors hover:text-copper-dark sm:text-base"
                    >
                      {profile.email}
                    </a>
                    <p className="mt-1.5 text-xs leading-5 text-ink/45">Opens your email app.</p>
                  </div>
                </TiltCard>

                {/* WhatsApp */}
                <TiltCard
                  max={4}
                  className="flex items-start gap-4 rounded-[1.75rem] border border-line bg-cream p-5 shadow-card sm:p-6"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage/10 text-sage">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-sm text-[15px] font-extrabold text-ink transition-colors hover:text-copper-dark sm:text-base"
                    >
                      {profile.phoneDisplay}
                      <ArrowUpRight className="h-4 w-4 text-copper-dark" strokeWidth={2.2} aria-hidden="true" />
                      <span className="sr-only"> — chat on WhatsApp (opens in a new tab)</span>
                    </a>
                    <p className="mt-1.5 text-xs leading-5 text-ink/45">Opens a WhatsApp chat in a new tab.</p>
                  </div>
                </TiltCard>

                {/* Location */}
                <TiltCard
                  max={4}
                  className="flex items-start gap-4 rounded-[1.75rem] border border-line bg-cream p-5 shadow-card sm:p-6"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sand/80 text-copper-dark">
                    <MapPin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/45">Location</p>
                    <p className="mt-1.5 text-[15px] font-extrabold text-ink sm:text-base">{profile.location}</p>
                    <p className="mt-1.5 text-xs leading-5 text-ink/45">Open to international research opportunities.</p>
                  </div>
                </TiltCard>

                <span className="sr-only" role="status" aria-live="polite">
                  {copied === 'email'
                    ? 'Email address copied to clipboard.'
                    : copied === 'error'
                      ? 'Could not copy automatically. Please select the address manually.'
                      : ''}
                </span>
              </div>
            </Reveal>

            {/* ── Contact form ────────────────────────────────────────── */}
            <Reveal delay={120} className="lg:col-span-7">
              <div className="group/form relative overflow-hidden rounded-[2rem] border border-line bg-cream p-6 shadow-soft transition-shadow duration-500 hover:shadow-lift sm:p-8 lg:p-9">
                <div
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-copper/55 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-mist/70 blur-3xl transition-opacity duration-500 sm:opacity-70 sm:group-hover/form:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-dark">
                      Contact form
                    </p>
                    <h2 className="mt-3 font-display text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2.3rem]">
                      Send a message
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-ink/60">
                      Fill in the details below. All fields are validated before your message is prepared.
                    </p>
                  </div>
                  <span className="float-soft hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-copper-light shadow-card sm:grid">
                    <Send className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </div>

                {CONTACT_ENDPOINT ? (
                  <div className="mt-6 flex gap-3 rounded-2xl border border-sage/20 bg-mist/60 p-4">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-sage" strokeWidth={2} aria-hidden="true" />
                    <p className="text-[13px] leading-6 text-ink/70">
                      This form is connected to a backend and will send your message directly.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 flex gap-3 rounded-2xl border border-copper/20 bg-sand/65 p-4">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-copper-dark" strokeWidth={2} aria-hidden="true" />
                    <p className="text-[13px] leading-6 text-ink/70">
                      <strong className="font-extrabold text-ink">
                        Backend integration required for direct sending.
                      </strong>{' '}
                      No form backend is connected in this build, so this form cannot submit messages by itself.
                      It validates your message and prepares it for your email app instead.
                    </p>
                  </div>
                )}

                <form className="mt-7" onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor={FIELD_IDS.name} className="mb-2 block text-[13px] font-extrabold text-ink">
                        Full name <span className="text-copper-dark" aria-hidden="true">*</span>
                      </label>
                      <input
                        id={FIELD_IDS.name}
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        maxLength={CONTACT_LIMITS.nameMax}
                        className={inputClasses(hasError('name'))}
                        {...errorProps('name')}
                      />
                      {fieldError('name')}
                    </div>

                    <div>
                      <label htmlFor={FIELD_IDS.email} className="mb-2 block text-[13px] font-extrabold text-ink">
                        Email address <span className="text-copper-dark" aria-hidden="true">*</span>
                      </label>
                      <input
                        id={FIELD_IDS.email}
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="name@example.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        className={inputClasses(hasError('email'))}
                        {...errorProps('email')}
                      />
                      {fieldError('email')}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor={FIELD_IDS.subject} className="mb-2 block text-[13px] font-extrabold text-ink">
                      Subject <span className="text-copper-dark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id={FIELD_IDS.subject}
                      name="subject"
                      type="text"
                      placeholder="e.g. Master’s research opportunity"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      maxLength={CONTACT_LIMITS.subjectMax}
                      className={inputClasses(hasError('subject'))}
                      {...errorProps('subject')}
                    />
                    {fieldError('subject')}
                  </div>

                  <div className="mt-5">
                    <label htmlFor={FIELD_IDS.message} className="mb-2 block text-[13px] font-extrabold text-ink">
                      Message <span className="text-copper-dark" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id={FIELD_IDS.message}
                      name="message"
                      rows={6}
                      placeholder="Share a little about the opportunity, programme or question…"
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      maxLength={CONTACT_LIMITS.messageMax}
                      className={`${inputClasses(hasError('message'))} resize-y`}
                      {...errorProps('message')}
                    />
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">{fieldError('message')}</div>
                      <p className="shrink-0 text-xs font-semibold tabular-nums text-ink/40">
                        {values.message.length} / {CONTACT_LIMITS.messageMax}
                      </p>
                    </div>
                  </div>

                  {/* Validation result — no backend connected */}
                  {status.state === 'ready' ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="mt-6 rounded-[1.5rem] border border-copper/25 bg-sand/65 p-5"
                    >
                      <div className="flex gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-copper/15 text-copper-dark">
                          <CheckCircle2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-extrabold text-ink">
                            Message validated — backend integration required.
                          </p>
                          <p className="mt-1.5 text-[13px] leading-6 text-ink/65">
                            Everything looks good, but automatic form submission is not connected in this build,
                            so nothing has been sent yet. Send the completed message through your email app, or
                            copy it below.
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                        <Button href={mailtoHref} icon={Mail} size="sm">
                          Open email app
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          icon={copied === 'message' ? Check : Copy}
                          onClick={() => copyText(formatMessageText(prepared), 'message')}
                        >
                          {copied === 'message' ? 'Message copied' : copied === 'error' ? 'Copy failed' : 'Copy message'}
                        </Button>
                      </div>
                    </div>
                  ) : null}

                  {status.state === 'sent' ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="mt-6 flex gap-3 rounded-[1.5rem] border border-sage/25 bg-mist/60 p-5"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage/15 text-sage">
                        <CheckCircle2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-ink">Message sent</p>
                        <p className="mt-1.5 text-[13px] leading-6 text-ink/65">{status.message}</p>
                      </div>
                    </div>
                  ) : null}

                  {status.state === 'error' ? (
                    <div
                      role="alert"
                      className="mt-6 flex gap-3 rounded-[1.5rem] border border-rose-300 bg-rose-50 p-5"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-700">
                        <AlertCircle className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-rose-900">Message not sent</p>
                        <p className="mt-1.5 text-[13px] leading-6 text-rose-800/80">
                          {status.message}{' '}
                          <a href={mailtoHref} className="font-extrabold underline underline-offset-2">
                            Email Fatima directly
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      size="lg"
                      icon={Send}
                      disabled={isSubmitting}
                      className="w-full shrink-0 sm:w-auto"
                    >
                      {isSubmitting
                        ? 'Sending…'
                        : CONTACT_ENDPOINT
                          ? 'Send Message'
                          : 'Validate & prepare message'}
                    </Button>
                    <p className="text-xs leading-5 text-ink/45">
                      Fields marked <span className="font-extrabold text-copper-dark">*</span> are required.
                      {CONTACT_ENDPOINT ? '' : ' Nothing is sent until you choose to send the prepared message.'}
                    </p>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
