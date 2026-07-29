'use client';

import { useMemo, useRef, useState } from 'react';
import { referralSources } from '../lib/content';
import { ceremonyTypes, FORM_ENDPOINT, site } from '../lib/site';

type FieldName =
  | 'name'
  | 'phone'
  | 'email'
  | 'ceremonyType'
  | 'preferredDate'
  | 'venue'
  | 'referral';

type Values = Record<FieldName, string> & { message: string; company: string };

const EMPTY: Values = {
  name: '',
  phone: '',
  email: '',
  ceremonyType: '',
  preferredDate: '',
  venue: '',
  referral: '',
  message: '',
  company: '',
};

/* Error text says what to fix, not just that something is wrong. Written for
   someone reading on a phone with English as a second language. */
const validators: Record<FieldName, (v: string) => string> = {
  name: (v) => {
    if (!v.trim()) return 'Please enter your full name.';
    if (v.trim().length < 2) return 'Please enter your full name.';
    return '';
  },
  phone: (v) => {
    if (!v.trim()) return 'Please enter a phone number we can call you on.';
    const digits = v.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      return 'Please enter a valid phone number, for example 0475 409 700.';
    }
    return '';
  },
  email: (v) => {
    if (!v.trim()) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim())) {
      return 'This email address is not complete. Check for a missing @ or .com';
    }
    return '';
  },
  ceremonyType: (v) => (v ? '' : 'Please choose the type of ceremony.'),
  preferredDate: (v) => {
    if (!v) return '';
    const picked = new Date(`${v}T00:00:00`);
    if (Number.isNaN(picked.getTime())) return 'Please enter a valid date.';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (picked < today) return 'Please choose a date that has not passed.';
    return '';
  },
  venue: (v) => {
    if (!v.trim()) return 'Please tell us the suburb, even if the venue is not booked yet.';
    return '';
  },
  referral: (v) => (v ? '' : 'Please let us know how you found us.'),
};

const ORDER: FieldName[] = [
  'name',
  'phone',
  'email',
  'ceremonyType',
  'preferredDate',
  'venue',
  'referral',
];

export default function EnquiryForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState<{ text: string; error: boolean } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const set = (field: keyof Values, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submitted && field in validators) {
      const name = field as FieldName;
      setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
    }
  };

  const blur = (field: FieldName) => {
    if (!submitted) return;
    setErrors((prev) => ({ ...prev, [field]: validators[field](values[field]) }));
  };

  const mailtoFallback = (v: Values) => {
    const body = [
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      `Email: ${v.email}`,
      `Ceremony type: ${v.ceremonyType}`,
      `Preferred date: ${v.preferredDate || 'Not given'}`,
      `Venue or suburb: ${v.venue}`,
      `Heard about us via: ${v.referral}`,
      '',
      'Message:',
      v.message || '(none)',
    ].join('\n');

    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(`Marriage enquiry from ${v.name}`)}` +
      `&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const nextErrors: Partial<Record<FieldName, string>> = {};
    for (const field of ORDER) nextErrors[field] = validators[field](values[field]);
    setErrors(nextErrors);

    const firstBad = ORDER.find((field) => nextErrors[field]);
    if (firstBad) {
      setStatus({ text: 'Please check the fields marked below and try again.', error: true });
      formRef.current?.querySelector<HTMLElement>(`#f-${firstBad}`)?.focus();
      return;
    }

    // Honeypot: report success and drop it.
    if (values.company) {
      setDone(true);
      return;
    }

    const { company: _company, ...payload } = values;

    if (!FORM_ENDPOINT) {
      setStatus({
        text: `Opening your email app with the enquiry ready to send. If nothing opens, email ${site.email} or call ${site.phoneDisplay}.`,
        error: false,
      });
      mailtoFallback(values);
      return;
    }

    setSending(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setDone(true);
    } catch {
      setStatus({
        text: `We could not send that from the website. Opening your email app instead. You can also call ${site.phoneDisplay}.`,
        error: true,
      });
      mailtoFallback(values);
    } finally {
      setSending(false);
    }
  };

  const field = (name: FieldName) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
    onBlur: () => blur(name),
  });

  const errFor = (name: FieldName) =>
    errors[name] ? (
      <span className="err" id={`e-${name}`}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 4.75v4M8 11.1v.05" strokeLinecap="round" />
        </svg>
        {errors[name]}
      </span>
    ) : null;

  /* --- Confirmation state ------------------------------------------------ */
  if (done) {
    return (
      <div className="form__done" role="status" aria-live="polite">
        <span className="form__done-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3>Your enquiry has been sent.</h3>
        <p>
          Thank you. I will reply as soon as I can, usually within a day. If your
          date is close or the matter is urgent, call {site.phoneDisplay} rather
          than waiting for the reply.
        </p>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            setDone(false);
            setValues(EMPTY);
            setErrors({});
            setSubmitted(false);
            setStatus(null);
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form" ref={formRef} onSubmit={onSubmit} noValidate>
      <div role="status" aria-live="polite">
        {status && (
          <p className={`form__status${status.error ? ' form__status--error' : ''}`}>
            {status.text}
          </p>
        )}
      </div>

      <div className={`field${errors.name ? ' has-error' : ''}`}>
        <label className="label" htmlFor="f-name">
          Full name
        </label>
        <input
          className="input"
          type="text"
          autoComplete="name"
          {...field('name')}
          onChange={(e) => set('name', e.target.value)}
        />
        {errFor('name')}
      </div>

      <div className="field-row">
        <div className={`field${errors.phone ? ' has-error' : ''}`}>
          <label className="label" htmlFor="f-phone">
            Phone
          </label>
          <input
            className="input"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            {...field('phone')}
            onChange={(e) => set('phone', e.target.value)}
          />
          {errFor('phone')}
        </div>

        <div className={`field${errors.email ? ' has-error' : ''}`}>
          <label className="label" htmlFor="f-email">
            Email
          </label>
          <input
            className="input"
            type="email"
            inputMode="email"
            autoComplete="email"
            {...field('email')}
            onChange={(e) => set('email', e.target.value)}
          />
          {errFor('email')}
        </div>
      </div>

      <div className="field-row">
        <div className={`field${errors.ceremonyType ? ' has-error' : ''}`}>
          <label className="label" htmlFor="f-ceremonyType">
            Ceremony type
          </label>
          <select
            className="select"
            {...field('ceremonyType')}
            onChange={(e) => set('ceremonyType', e.target.value)}
          >
            <option value="">Please choose</option>
            {ceremonyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errFor('ceremonyType')}
        </div>

        <div className={`field${errors.preferredDate ? ' has-error' : ''}`}>
          <label className="label" htmlFor="f-preferredDate">
            Preferred date <span className="opt">(if you have one)</span>
          </label>
          <input
            className="input"
            type="date"
            min={today}
            {...field('preferredDate')}
            aria-describedby={errors.preferredDate ? 'e-preferredDate h-date' : 'h-date'}
            onChange={(e) => set('preferredDate', e.target.value)}
          />
          {errFor('preferredDate')}
          <span className="hint" id="h-date">
            The NOIM must be lodged one month and one day before the ceremony.
          </span>
        </div>
      </div>

      <div className="field-row">
        <div className={`field${errors.venue ? ' has-error' : ''}`}>
          <label className="label" htmlFor="f-venue">
            Venue or location
          </label>
          <input
            className="input"
            type="text"
            placeholder="Suburb, home, hall or masjid"
            {...field('venue')}
            onChange={(e) => set('venue', e.target.value)}
          />
          {errFor('venue')}
        </div>

        <div className={`field${errors.referral ? ' has-error' : ''}`}>
          <label className="label" htmlFor="f-referral">
            How did you hear about us?
          </label>
          <select
            className="select"
            {...field('referral')}
            onChange={(e) => set('referral', e.target.value)}
          >
            <option value="">Please choose</option>
            {referralSources.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errFor('referral')}
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="f-message">
          Message <span className="opt">(optional)</span>
        </label>
        <textarea
          className="textarea"
          id="f-message"
          name="message"
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="Roughly how many guests? Is the wali available? Anything you want us to know."
        />
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input
          type="text"
          id="f-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => set('company', e.target.value)}
        />
      </div>

      <div>
        <button className="btn btn--block" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send enquiry'}
        </button>
        <p className="hint" style={{ marginTop: '0.75rem' }}>
          Your details go only to the celebrant. We do not share them with anyone.
        </p>
      </div>
    </form>
  );
}
