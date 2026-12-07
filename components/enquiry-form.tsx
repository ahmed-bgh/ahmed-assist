'use client';

import { useRef, useState, type SubmitEvent } from 'react';

export function EnquiryForm({ general = false }: { general?: boolean }) {
  const formName = general ? 'contact' : 'visibility-review';
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submitting = useRef(false);
  const pending = status === 'sending';

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === 'string') body.append(key, value);
    });

    submitting.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('/', {
        method: 'POST',
        body,
        signal: controller.signal,
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
    }
  };

  return (
    <form
      className="enquiry-form"
      name={formName}
      method="POST"
      action={general ? '/message-received' : '/thank-you'}
      data-netlify="true"
      netlify-honeypot="company-website"
      onSubmit={submit}
    >
      <input type="hidden" name="form-name" value={formName} />
      <p className="honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="company-website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <p>Fields marked * are required.</p>
      <div className="field-grid">
        <label>
          Name <span aria-hidden="true">*</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            readOnly={pending}
          />
        </label>
        <label>
          Email <span aria-hidden="true">*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            readOnly={pending}
          />
        </label>
      </div>
      <label>
        Website URL {general ? '(optional)' : <span aria-hidden="true">*</span>}
        <input
          name="website"
          type="url"
          inputMode="url"
          placeholder="https://example.com"
          required={!general}
          maxLength={300}
          readOnly={pending}
        />
      </label>
      <label>
        {general
          ? 'What can I help with?'
          : 'What would you most like to improve?'}{' '}
        <span aria-hidden="true">*</span>
        <textarea
          name="priority"
          rows={4}
          required
          maxLength={1000}
          readOnly={pending}
        />
      </label>
      <label className="consent-row">
        <input
          name="contact-consent"
          type="checkbox"
          value="yes"
          required
          disabled={pending}
        />
        <span>
          I agree that Ahmed may use these details to reply to this enquiry.
        </span>
      </label>
      <button className="button primary" type="submit" aria-disabled={pending}>
        {general ? 'Send message' : 'Request my free review'}
      </button>
      <output className="form-feedback" data-state={status}>
        {status === 'sending' && 'Sending…'}
        {status === 'sent' && (general
          ? 'Thanks for your message. I’ll reply to the email address you provided.'
          : 'Thanks for requesting a review. I’ll look at your website and reply by email.')}
        {status === 'error' && (
          <>We couldn’t confirm your submission. Your details are still here. Try again or{' '}
            <a href="mailto:Ahmedboughou246@gmail.com">email Ahmed</a>.
          </>
        )}
      </output>
      <p className="form-note">
        No mailing-list signup. Your message is used only to respond to this
        request. See the <a href="/privacy">privacy information</a>.
      </p>
    </form>
  );
}
